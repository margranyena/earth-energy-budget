

# -*- coding: utf-8 -*-
"""
Exercici KIKO — 01. Balanç radiatiu al límit superior de l'atmosfera.

Dades: ERA5, mitjanes mensuals globals, gener 2020-desembre 2024.

Resultats:
    - Figura de l'ASR, l'OLR i la radiació neta segons la latitud.
    - Mitjanes globals ponderades per l'àrea.
"""

# %% 1. Llibreries i carpetes

from pathlib import Path

import numpy as np
import xarray as xr
import matplotlib.pyplot as plt


# Carpeta del projecte: dades/ i resultats/ al costat de code/.
BASE = Path(__file__).resolve().parents[1]

FITXER = BASE / "dades" / "ERA5_fluxos_2020_2024.nc"
RESULTATS = BASE / "resultats"

if not FITXER.is_file():
    raise FileNotFoundError(
        f"No s'ha trobat el fitxer:\n{FITXER}\n"
        "Comprova que has copiat les dades a la carpeta dades."
    )

RESULTATS.mkdir(parents=True, exist_ok=True)


# %% 2. Obrir el fitxer i identificar les variables

with xr.open_dataset(FITXER) as ds:

    print("\nCONTINGUT DEL FITXER")
    print(ds)

    print("\nVARIABLES I UNITATS")
    for nom, variable in ds.data_vars.items():
        print(
            f"{nom}: "
            f"{variable.attrs.get('long_name', '')} "
            f"[{variable.attrs.get('units', '')}]"
        )

    print("\nPERÍODE")
    print("Primer registre:", str(ds.valid_time.values[0]))
    print("Darrer registre:", str(ds.valid_time.values[-1]))
    print("Nombre de mesos:", ds.sizes["valid_time"])

    if ds.sizes["valid_time"] != 60:
        raise ValueError("Esperàvem 60 mesos de dades.")

    # Mitjana aritmètica: mateix pes per a cadascun dels 60 mesos.
    # float64 millora la precisió numèrica de les mitjanes.
    asr = ds["avg_tnswrf"].mean(
        dim="valid_time", dtype=np.float64, skipna=False
    ).load()

    # ERA5 expressa els fluxos positius cap avall.
    # Per obtenir la radiació sortint positiva, canviem el signe.
    olr = -ds["avg_tnlwrf"].mean(
        dim="valid_time", dtype=np.float64, skipna=False
    ).load()


# %% 3. Radiació neta i mitjanes zonals

neta = asr - olr

# Mitjana zonal = mitjana sobre totes les longituds.
# Ordenem les latituds de sud a nord per als gràfics.
asr_zonal = asr.mean("longitude").sortby("latitude")
olr_zonal = olr.mean("longitude").sortby("latitude")
neta_zonal = neta.mean("longitude").sortby("latitude")

latitud = neta_zonal.latitude


# %% 4. Mitjanes globals ponderades per l'àrea

# En una graella regular de latitud-longitud, l'àrea de les
# cel·les és proporcional, aproximadament, a cos(latitud).
# Les cel·les properes als pols ocupen menys àrea.
pesos = np.cos(np.deg2rad(latitud)).clip(min=0)

asr_global = asr_zonal.weighted(pesos).mean("latitude").item()
olr_global = olr_zonal.weighted(pesos).mean("latitude").item()
neta_global = neta_zonal.weighted(pesos).mean("latitude").item()

print("\nMITJANES GLOBALS 2020–2024")
print(f"Radiació solar absorbida (ASR): {asr_global:.3f} W/m²")
print(f"Radiació infraroja sortint (OLR): {olr_global:.3f} W/m²")
print(f"Radiació neta (N): {neta_global:+.3f} W/m²")


# %% 5. Figura del balanç radiatiu

fig, ax = plt.subplots(figsize=(10, 5.5))

ax.plot(
    latitud, asr_zonal,
    color="#D99400", linewidth=2,
    label="Radiació solar absorbida (ASR)"
)

ax.plot(
    latitud, olr_zonal,
    color="#7960A6", linewidth=2,
    label="Radiació infraroja sortint (OLR)"
)

ax.plot(
    latitud, neta_zonal,
    color="black", linewidth=2,
    label="Radiació neta (N = ASR − OLR)"
)

ax.axhline(0, color="grey", linewidth=0.9, linestyle="--")

ax.set(
    xlim=(-90, 90),
    xlabel="Latitud",
    ylabel="Flux radiatiu (W m$^{-2}$)",
    title="Balanç radiatiu al límit superior de l'atmosfera\n"
          "ERA5 · Mitjana 2020–2024"
)

ax.set_xticks([-90, -60, -30, 0, 30, 60, 90])
ax.set_xticklabels(
    ["90° S", "60° S", "30° S", "0°", "30° N", "60° N", "90° N"]
)

ax.grid(alpha=0.2)
ax.legend(loc="best", frameon=False)

fig.tight_layout()

sortida = RESULTATS / "01_balanc_radiatiu_TOA.png"
fig.savefig(sortida, dpi=300, bbox_inches="tight")

plt.show()

print(f"\nFigura guardada a:\n{sortida}")

# %% 6. Latituds on la radiació neta canvia de signe

from scipy.integrate import cumulative_trapezoid

lat = neta_zonal.latitude.values
n = neta_zonal.values

# Detectem els intervals amb un canvi de signe.
index_canvis = np.where(n[:-1] * n[1:] < 0)[0]

print("\nLATITUDS ON N CANVIA DE SIGNE")

for i in index_canvis:

    # Interpolació lineal per trobar la latitud on N = 0.
    lat_zero = (
        lat[i]
        - n[i] * (lat[i + 1] - lat[i]) / (n[i + 1] - n[i])
    )

    hemisferi = "N" if lat_zero >= 0 else "S"
    print(f"N = 0 a {abs(lat_zero):.2f}° {hemisferi}")


# %% 7. Transport total de calor

R = 6_371_000.0  # Radi mitjà terrestre, en metres

# Les latituds ja estan ordenades de sud a nord.
phi = np.deg2rad(lat)

# Fem servir la mitjana calculada, amb tota la seva precisió.
# No introduïm manualment el valor arrodonit de 0.503.
n_corregida = n - neta_global

# Integració respecte de la latitud en radians.
transport_w = 2 * np.pi * R**2 * cumulative_trapezoid(
    n_corregida * np.cos(phi),
    x=phi,
    initial=0
)

transport_pw = transport_w / 1e15

i_nord = np.argmax(transport_pw)
i_sud = np.argmin(transport_pw)

print("\nTRANSPORT TOTAL DE CALOR")

print(
    f"Màxim cap al nord: {transport_pw[i_nord]:.3f} PW "
    f"a {lat[i_nord]:+.2f}°"
)

print(
    f"Màxim cap al sud: {abs(transport_pw[i_sud]):.3f} PW "
    f"a {lat[i_sud]:+.2f}°"
)

print(
    "Transport al pol Nord, que ha de ser pràcticament zero: "
    f"{transport_pw[-1]:.3e} PW"
)

# Comparació amb els 20 TW que proporciona l'enunciat.
consum_huma_pw = 20 / 1000  # 20 TW = 0.020 PW

print("\nCOMPARACIÓ AMB EL CONSUM ENERGÈTIC HUMÀ")

print(
    "Màxim cap al nord / 20 TW: "
    f"{transport_pw[i_nord] / consum_huma_pw:.1f} vegades"
)

print(
    "Màxim cap al sud / 20 TW: "
    f"{abs(transport_pw[i_sud]) / consum_huma_pw:.1f} vegades"
)


# %% 8. Figura del transport total

fig, ax = plt.subplots(figsize=(10, 5.5))

ax.plot(
    lat, transport_pw,
    color="black", linewidth=2,
    label="Transport total: atmosfera + oceà"
)

ax.axhline(0, color="grey", linewidth=0.9, linestyle="--")
ax.axvline(0, color="grey", linewidth=0.8, linestyle=":")

ax.set(
    xlim=(-90, 90),
    xlabel="Latitud",
    ylabel="Transport de calor cap al nord (PW)",
    title="Transport meridional total de calor estimat\n"
          "ERA5 · Mitjana 2020–2024"
)

ax.set_xticks([-90, -60, -30, 0, 30, 60, 90])
ax.set_xticklabels(
    ["90° S", "60° S", "30° S", "0°", "30° N", "60° N", "90° N"]
)

ax.grid(alpha=0.2)
ax.legend(frameon=False)

fig.tight_layout()

sortida = RESULTATS / "02_transport_total_calor.png"
fig.savefig(sortida, dpi=300, bbox_inches="tight")

plt.show()

print(f"\nFigura guardada a:\n{sortida}")