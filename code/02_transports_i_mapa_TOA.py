

# -*- coding: utf-8 -*-
"""
Exercici KIKO — Transports de calor i mapa de radiació neta.

ERA5: mitjana dels 60 mesos de 2020–2024.

Figures:
    03_transports_total_atmosfera_ocea.png
    04_mapa_radiacio_neta_TOA.png
"""

# %% 1. Llibreries i carpetes

from pathlib import Path

import numpy as np
import xarray as xr
import matplotlib.pyplot as plt

from scipy.integrate import cumulative_trapezoid
from matplotlib.ticker import AutoMinorLocator

import cartopy.crs as ccrs
from cartopy.util import add_cyclic_point


# Carpeta del projecte: dades/ i resultats/ al costat de code/.
BASE = Path(__file__).resolve().parents[1]

FITXER_FLUXOS = BASE / "dades" / "ERA5_fluxos_2020_2024.nc"
FITXER_MASCARA = BASE / "dades" / "ERA5_land_sea_mask.nc"

RESULTATS = BASE / "resultats"
RESULTATS.mkdir(parents=True, exist_ok=True)

for fitxer in [FITXER_FLUXOS, FITXER_MASCARA]:
    if not fitxer.is_file():
        raise FileNotFoundError(f"No s'ha trobat:\n{fitxer}")


# %% 2. Mitjanes temporals dels sis fluxos

noms_variables = [
    "avg_tnswrf",  # Ona curta neta al cim de l'atmosfera
    "avg_tnlwrf",  # Ona llarga neta al cim de l'atmosfera
    "avg_snswrf",  # Ona curta neta a la superfície
    "avg_snlwrf",  # Ona llarga neta a la superfície
    "avg_slhtf",   # Calor latent
    "avg_ishf",    # Calor sensible
]

mitjanes = {}

with xr.open_dataset(FITXER_FLUXOS) as ds:

    if ds.sizes["valid_time"] != 60:
        raise ValueError("Esperàvem 60 mesos de dades.")

    # Reduïm una variable cada vegada per limitar l'ús de memòria.
    for nom in noms_variables:

        print(f"Calculant la mitjana de {nom}...")

        mitjanes[nom] = (
            ds[nom]
            .mean("valid_time", dtype=np.float64, skipna=False)
            .sortby("latitude")
            .load()
        )


# %% 3. Radiació neta al cim i flux net superficial

# Positiu cap avall, segons la convenció ECMWF.
asr = mitjanes["avg_tnswrf"]
olr = -mitjanes["avg_tnlwrf"]

neta = asr - olr

# Q positiu: la superfície guanya calor.
q = (
    mitjanes["avg_snswrf"]
    + mitjanes["avg_snlwrf"]
    + mitjanes["avg_slhtf"]
    + mitjanes["avg_ishf"]
)


# %% 4. Màscara terra-mar

with xr.open_dataset(FITXER_MASCARA) as ds_mask:

    lsm = ds_mask["lsm"]

    if "valid_time" in lsm.dims:
        lsm = lsm.isel(valid_time=0, drop=True)

    lsm = lsm.sortby("latitude").load()

# Exigim que les coordenades espacials coincideixin.
q, lsm = xr.align(q, lsm, join="exact")

# Seguim el llindar que indica l'exercici.
ocea = lsm <= 0.5


# %% 5. Correcció dels desequilibris globals

lat = neta.latitude.values
phi = np.deg2rad(lat)

pesos = np.cos(np.deg2rad(neta.latitude)).clip(min=0)

# Radiació neta mitjana zonal i mitjana global.
neta_zonal = neta.mean("longitude")

neta_global = (
    neta_zonal
    .weighted(pesos)
    .mean("latitude")
    .item()
)

# Mitjana de Q només sobre la superfície oceànica.
q_global_ocea = (
    q.where(ocea)
    .weighted(pesos)
    .mean(("latitude", "longitude"))
    .item()
)

# Corregim N a tot el planeta.
neta_zonal_corregida = neta_zonal - neta_global

# Corregim Q només als punts oceànics i posem zero a terra.
q_corregit = (q - q_global_ocea).where(ocea, other=0.0)

# La mitjana inclou totes les longituds, també els zeros terrestres.
# Així conservem la fracció oceànica de cada franja de latitud.
q_zonal_corregit = q_corregit.mean("longitude")


# %% 6. Transports meridionals de calor

R = 6_371_000.0  # Radi terrestre, metres


def calcula_transport(flux_zonal):
    """Integra des del pol Sud; retorna transport cap al nord en PW."""

    integral = cumulative_trapezoid(
        flux_zonal.values * np.cos(phi),
        x=phi,
        initial=0.0
    )

    return 2 * np.pi * R**2 * integral / 1e15


t_total = calcula_transport(neta_zonal_corregida)
t_ocea = calcula_transport(q_zonal_corregit)
t_atmosfera = t_total - t_ocea

print("\nMITJANES ABANS DE LA CORRECCIÓ")
print(f"N global: {neta_global:+.3f} W/m²")
print(f"Q mitjà sobre l'oceà: {q_global_ocea:+.3f} W/m²")

print("\nTRANSPORTS AL POL NORD — han de ser pràcticament zero")
print(f"Total: {t_total[-1]:.3e} PW")
print(f"Oceà: {t_ocea[-1]:.3e} PW")
print(f"Atmosfera: {t_atmosfera[-1]:.3e} PW")

print("\nMÀXIMS DE TRANSPORT TOTAL")
i_nord = np.argmax(t_total)
i_sud = np.argmin(t_total)

print(
    f"Cap al nord: {t_total[i_nord]:.3f} PW "
    f"a {lat[i_nord]:+.2f}°"
)
print(
    f"Cap al sud: {abs(t_total[i_sud]):.3f} PW "
    f"a {lat[i_sud]:+.2f}°"
)

print("\nTRANSPORTS A 26° N")
for nom, transport in [
    ("Total", t_total),
    ("Oceà", t_ocea),
    ("Atmosfera", t_atmosfera)
]:
    print(f"{nom}: {np.interp(26.0, lat, transport):+.3f} PW")


# %% 7. Gràfica dels transports, amb el format dels apunts

fig, ax = plt.subplots(figsize=(7, 8))

ax.fill_betweenx(
    lat, 0, t_ocea,
    color="#51489C", alpha=0.20
)

ax.plot(
    t_total, lat,
    color="black", linewidth=2.5,
    label="Total"
)

ax.plot(
    t_atmosfera, lat,
    color="red", linewidth=2.2,
    label="Atmosfera"
)

ax.plot(
    t_ocea, lat,
    color="#51489C", linewidth=2.2,
    label="Oceà"
)

ax.axvline(0, color="grey", linewidth=0.9)
ax.axhline(0, color="grey", linewidth=0.7, linestyle=":")

# Límits simètrics que permeten veure totes les corbes.
maxim = max(
    np.max(np.abs(t_total)),
    np.max(np.abs(t_ocea)),
    np.max(np.abs(t_atmosfera))
)
limit = max(6.0, float(np.ceil(maxim)))

ax.set_xlim(-limit, limit)
ax.set_ylim(-90, 90)

ax.set_yticks([-90, -60, -30, 0, 30, 60, 90])
ax.set_yticklabels(
    ["90° S", "60° S", "30° S", "0°", "30° N", "60° N", "90° N"]
)

ax.xaxis.set_minor_locator(AutoMinorLocator(2))
ax.yaxis.set_minor_locator(AutoMinorLocator(3))

ax.tick_params(
    axis="both", which="both",
    direction="out", top=True, right=True
)
ax.tick_params(axis="y", labelright=True)

ax.set_xlabel("Transport de calor cap al nord (PW)")
ax.set_ylabel("Latitud")

ax.set_title(
    "Transport meridional de calor estimat\n"
    "ERA5 · Mitjana 2020–2024"
)

ax.legend(loc="lower right", frameon=False, fontsize=12)

fig.tight_layout()

sortida = RESULTATS / "03_transports_total_atmosfera_ocea.png"
fig.savefig(sortida, dpi=300, bbox_inches="tight")

plt.show()

print(f"\nFigura guardada a:\n{sortida}")


# %% 8. Preparar el mapa de radiació neta

# El mapa mostra N original, sense restar la mitjana global.
# La correcció anterior s'utilitza per estimar els transports.

neta_mapa = (
    neta
    .assign_coords(
        longitude=((neta.longitude + 180) % 360) - 180
    )
    .sortby("longitude")
    .transpose("latitude", "longitude")
)

# Tanquem el mapa a la unió entre -180° i +180°.
neta_ciclica, lon_ciclica = add_cyclic_point(
    neta_mapa.values,
    coord=neta_mapa.longitude.values,
    axis=-1
)


# %% 9. Mapa global de radiació neta

fig = plt.figure(figsize=(12, 6.6))

ax = fig.add_subplot(
    1, 1, 1,
    projection=ccrs.Mollweide(central_longitude=0)
)

ax.set_global()

nivells = np.arange(-150, 151, 15)

mapa = ax.contourf(
    lon_ciclica,
    neta_mapa.latitude.values,
    neta_ciclica,
    levels=nivells,
    cmap="RdYlBu_r",
    extend="both",
    transform=ccrs.PlateCarree()
)

ax.coastlines(resolution="110m", color="black", linewidth=0.6)

ax.gridlines(
    xlocs=np.arange(-180, 181, 30),
    ylocs=np.arange(-60, 61, 30),
    linewidth=0.5,
    color="grey",
    alpha=0.6,
    linestyle=":"
)

ax.set_title(
    "Radiació neta al límit superior de l'atmosfera: ASR − OLR\n"
    "ERA5 · Mitjana 2020–2024",
    pad=15
)

cbar = fig.colorbar(
    mapa, ax=ax,
    orientation="horizontal",
    pad=0.06,
    shrink=0.80,
    aspect=40,
    ticks=np.arange(-150, 151, 50)
)

cbar.set_label("Radiació neta (W m$^{-2}$)")

sortida = RESULTATS / "04_mapa_radiacio_neta_TOA.png"
fig.savefig(sortida, dpi=300, bbox_inches="tight")

plt.show()

print(f"\nMapa guardat a:\n{sortida}")

# %% 10. Mapa del flux net de calor aire-mar

# Representem Q original, sense restar la mitjana oceànica.
# La correcció es fa servir només per estimar els transports.

q_mapa = (
    q.where(ocea)
    .assign_coords(
        longitude=((q.longitude + 180) % 360) - 180
    )
    .sortby("longitude")
    .transpose("latitude", "longitude")
)

q_ciclic, lon_ciclica_q = add_cyclic_point(
    q_mapa.values,
    coord=q_mapa.longitude.values,
    axis=-1
)

fig = plt.figure(figsize=(12, 6.6))

ax = fig.add_subplot(
    1, 1, 1,
    projection=ccrs.Mollweide(central_longitude=180)
)

ax.set_global()

# Els punts terrestres emmascarats es veuran de color gris.
ax.set_facecolor("#D9D9D9")

nivells_q = np.arange(-300, 301, 25)

mapa_q = ax.contourf(
    lon_ciclica_q,
    q_mapa.latitude.values,
    q_ciclic,
    levels=nivells_q,
    cmap="RdBu_r",
    extend="both",
    transform=ccrs.PlateCarree()
)

ax.coastlines(
    resolution="110m",
    color="black",
    linewidth=0.6
)

ax.gridlines(
    xlocs=np.arange(-180, 181, 30),
    ylocs=np.arange(-60, 61, 30),
    linewidth=0.5,
    color="grey",
    alpha=0.6,
    linestyle=":"
)

ax.set_title(
    "Flux net de calor aire-mar: positiu cap a l'oceà\n"
    "ERA5 · Mitjana 2020–2024",
    pad=15
)

cbar = fig.colorbar(
    mapa_q,
    ax=ax,
    orientation="horizontal",
    pad=0.06,
    shrink=0.80,
    aspect=40,
    ticks=np.arange(-300, 301, 100)
)

cbar.set_label("Flux net de calor cap a l'oceà (W m$^{-2}$)")

sortida = RESULTATS / "05_mapa_flux_net_aire_mar.png"

fig.savefig(
    sortida,
    dpi=300,
    bbox_inches="tight"
)

plt.show()

print(f"\nMapa guardat a:\n{sortida}")

print("\nFLUX NET DE CALOR SOBRE L'OCEÀ")
print(f"Mitjana oceànica: {q_global_ocea:+.3f} W/m²")
print(f"Mínim del mapa: {q_mapa.min().item():.1f} W/m²")
print(f"Màxim del mapa: {q_mapa.max().item():.1f} W/m²")


# %% 11. Resum numèric per a l'informe

import csv

resum = []


def registra(magnitud, valor, unitat):
    """Mostra un resultat i l'afegeix a la taula del resum."""
    resum.append([magnitud, float(valor), unitat])
    print(f"{magnitud}: {valor:+.3f} {unitat}")


print("\n========== RESULTATS PER A L'INFORME ==========")

# 1. Mitjanes globals.
asr_global = (
    asr.mean("longitude")
    .weighted(pesos).mean("latitude").item()
)

olr_global = (
    olr.mean("longitude")
    .weighted(pesos).mean("latitude").item()
)

print("\nMITJANES")
registra("ASR global", asr_global, "W/m²")
registra("OLR global", olr_global, "W/m²")
registra("N global", neta_global, "W/m²")
registra("Q mitjà oceànic", q_global_ocea, "W/m²")


# 2. Latituds on N canvia de signe.
n = neta_zonal.values

canvis = np.flatnonzero(
    np.signbit(n[:-1]) != np.signbit(n[1:])
)

print("\nCANVIS DE SIGNE DE N — latitud positiva = nord")

for numero, i in enumerate(canvis, start=1):

    lat_zero = (
        lat[i]
        - n[i] * (lat[i + 1] - lat[i]) / (n[i + 1] - n[i])
    )

    registra(f"Latitud N=0 ({numero})", lat_zero, "graus")


# 3. Màxims dels transports.
print("\nMÀXIMS — transport positiu = nord; negatiu = sud")

for nom, transport in [
    ("Total", t_total),
    ("Oceà", t_ocea),
    ("Atmosfera", t_atmosfera)
]:
    i_max = np.argmax(transport)
    i_min = np.argmin(transport)

    registra(f"{nom}: màxim cap al nord", transport[i_max], "PW")
    registra(f"{nom}: latitud del màxim nord", lat[i_max], "graus")

    registra(f"{nom}: màxim cap al sud", transport[i_min], "PW")
    registra(f"{nom}: latitud del màxim sud", lat[i_min], "graus")


# 4. Comparació del transport total amb el consum humà.
# 1 PW = 1000 TW; per tant, 20 TW = 0.020 PW.
print("\nCOMPARACIÓ AMB 20 TW")

registra(
    "Màxim total nord / consum humà",
    np.max(t_total) / 0.020,
    "vegades"
)

registra(
    "Màxim total sud / consum humà",
    abs(np.min(t_total)) / 0.020,
    "vegades"
)


# 5. Transports a 26° N.
print("\nTRANSPORTS A 26° N")

for nom, transport in [
    ("Total", t_total),
    ("Oceà", t_ocea),
    ("Atmosfera", t_atmosfera)
]:
    registra(
        f"{nom} a 26° N",
        np.interp(26.0, lat, transport),
        "PW"
    )


# 6. Guardar el resum numèric.
fitxer_resum = RESULTATS / "06_resum_numeric.csv"

with fitxer_resum.open("w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f, delimiter=";")
    writer.writerow(["Magnitud", "Valor", "Unitat"])
    writer.writerows(resum)


# 7. Guardar també els perfils de totes les latituds.
fitxer_perfils = RESULTATS / "07_perfils_latitudinals.csv"

with fitxer_perfils.open("w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f, delimiter=";")

    writer.writerow([
        "Latitud_graus",
        "ASR_W_m2",
        "OLR_W_m2",
        "N_W_m2",
        "Transport_total_PW",
        "Transport_ocea_PW",
        "Transport_atmosfera_PW"
    ])

    writer.writerows(zip(
        lat,
        asr.mean("longitude").values,
        olr.mean("longitude").values,
        neta_zonal.values,
        t_total,
        t_ocea,
        t_atmosfera
    ))

print(f"\nResum guardat a:\n{fitxer_resum}")
print(f"\nPerfils guardats a:\n{fitxer_perfils}")