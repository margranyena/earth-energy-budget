# -*- coding: utf-8 -*-
"""
Exporta les climatologies ERA5 per a la web, sense corregir els fluxos.
Executa primer els scripts 01 i 02. Ús: python code/03_prepara_dades_web.py
Opcions: --base CARPETA_EXERCICI --output CARPETA_EXPORTACIO.
"""

from pathlib import Path
import argparse
import csv
import json
import shutil
import numpy as np
import xarray as xr

ROOT = Path(__file__).resolve().parents[1]
MONTHS = ['Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny',
          'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre']
TOP = ['avg_tnswrf', 'avg_tnlwrf']
SURFACE = ['avg_snswrf', 'avg_snlwrf', 'avg_slhtf', 'avg_ishf']


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False,
                               separators=(',', ':'), allow_nan=False), encoding='utf-8')


def geographic_order(array):
    return (array.assign_coords(longitude=(array.longitude + 180) % 360 - 180)
            .sortby('longitude').sortby('latitude'))


def grid_values(array):
    values = np.round(array.transpose('latitude', 'longitude').values, 1)
    return [[float(v) if np.isfinite(v) else None for v in row] for row in values]


def export(base, output):
    flux_file = base / 'dades' / 'ERA5_fluxos_2020_2024.nc'
    mask_file = base / 'dades' / 'ERA5_land_sea_mask.nc'
    for path in [flux_file, mask_file]:
        if not path.is_file():
            raise FileNotFoundError(f'No s’ha trobat {path}')
    with xr.open_dataset(mask_file) as dataset:
        ocean = (dataset['lsm'].squeeze(drop=True) <= 0.5).load()
    means = {'toa_net': None, 'surface_net': None}
    monthly = {'toa_net': None, 'surface_net': None}
    with xr.open_dataset(flux_file) as dataset:
        time = dataset.valid_time
        if (time.size != 60 or str(time.values[0])[:7] != '2020-01'
                or str(time.values[-1])[:7] != '2024-12'):
            raise ValueError('S’esperen els 60 mesos de gener de 2020 a desembre de 2024.')
        if (dataset.sizes['latitude'], dataset.sizes['longitude']) != (721, 1440):
            raise ValueError('S’espera la graella global ERA5 de 0,25 graus.')
        for name in TOP + SURFACE:
            field = 'toa_net' if name in TOP else 'surface_net'
            print(f'Preparant {name}...', flush=True)
            # Un mes, un pes; els fluxos ja són taxes mitjanes en W/m².
            mean = dataset[name].mean('valid_time', dtype=np.float64, skipna=False).load()
            # Mostrejar abans de fer la mitjana conserva els mateixos punts.
            sample = dataset[name].isel(latitude=slice(None, None, 4), longitude=slice(None, None, 4))
            clim = (sample.groupby('valid_time.month')
                    .mean('valid_time', dtype=np.float64, skipna=False).load())
            means[field] = mean if means[field] is None else means[field] + mean
            monthly[field] = clim if monthly[field] is None else monthly[field] + clim
    # La suma dels dos fluxos TOA positius cap avall equival a ASR - OLR.
    weights = np.cos(np.deg2rad(means['toa_net'].latitude))
    mean_n = float(means['toa_net'].weighted(weights).mean(('latitude', 'longitude')))
    ocean, q = xr.align(ocean, means['surface_net'], join='exact')
    mean_q = float(q.where(ocean).weighted(weights).mean(('latitude', 'longitude')))
    ocean_sample = geographic_order(ocean.isel(latitude=slice(None, None, 4), longitude=slice(None, None, 4)))
    for field in means:
        mean = geographic_order(means[field].isel(latitude=slice(None, None, 4), longitude=slice(None, None, 4)))
        clim = geographic_order(monthly[field])
        if field == 'surface_net':
            mean, clim = mean.where(ocean_sample), clim.where(ocean_sample)
        write_json(output / field / 'mean.json', grid_values(mean))
        for month in range(1, 13):
            write_json(output / field / f'{month:02d}.json', grid_values(clim.sel(month=month)))
    columns = {
        'latitude': 'Latitud_graus', 'asr': 'ASR_W_m2', 'olr': 'OLR_W_m2',
        'net_radiation': 'N_W_m2', 'total_transport': 'Transport_total_PW',
        'ocean_transport': 'Transport_ocea_PW', 'atmosphere_transport': 'Transport_atmosfera_PW',
    }
    profile_file = base / 'resultats' / '07_perfils_latitudinals.csv'
    if not profile_file.is_file():
        raise FileNotFoundError('Executa primer code/02_transports_i_mapa_TOA.py.')
    with profile_file.open(encoding='utf-8-sig', newline='') as stream:
        rows = list(csv.DictReader(stream, delimiter=';'))
    write_json(output / 'profiles.json', {key: [float(row[col]) for row in rows] for key, col in columns.items()})
    metadata = {
        'title': 'El balanç energètic de la Terra', 'period': '2020–2024',
        'source': 'Reanàlisi ERA5 de mitjanes mensuals', 'months': MONTHS,
        'monthly_definition': 'Cada mes del calendari és la mitjana de les seves cinc ocurrències durant 2020–2024.',
        'annual_definition': 'Mitjana aritmètica dels 60 camps mensuals de 2020–2024.',
        'source_grid_degrees': 0.25, 'display_grid_degrees': 1.0,
        'display_grid_method': 'Un punt de cada quatre de la graella original; no és una mitjana de cel·les.',
        'latitude': ocean_sample.latitude.values.tolist(), 'longitude': ocean_sample.longitude.values.tolist(),
        'fields': {
            'toa_net': {'label': "Radiació neta al límit superior de l'atmosfera", 'units': 'W m⁻²',
                        'color_limits': [-150, 150], 'monthly_color_limits': [-250, 250],
                        'positive': "Guany d'energia del sistema terrestre", 'negative': "Pèrdua d'energia del sistema terrestre"},
            'surface_net': {'label': 'Flux net de calor aire-mar', 'units': 'W m⁻²', 'color_limits': [-300, 300],
                            'positive': "Guany de calor de l'oceà", 'negative': "Pèrdua de calor de l'oceà"},
        },
        'summary': {'global_net_radiation_wm2': mean_n, 'ocean_mean_surface_flux_wm2': mean_q},
        'notes': ['Els mapes mostren els fluxos originals.',
                  'Les mitjanes només se sostreuen per estimar els transports.',
                  'El transport atmosfèric és el total menys l’oceànic.'],
    }
    write_json(output / 'metadata.json', metadata)
    for name in ['06_resum_numeric.csv', '07_perfils_latitudinals.csv']:
        source, destination = base / 'resultats' / name, output / name
        if source.resolve() != destination.resolve():
            shutil.copy2(source, destination)
    # Les costes Natural Earth ja es distribueixen amb el repositori.
    coast = ROOT / 'data' / 'coastlines.json'
    if coast.is_file() and coast.resolve() != (output / coast.name).resolve():
        shutil.copy2(coast, output / coast.name)
    print(f'Dades preparades a: {output}')
    print(f'N global: {mean_n:+.6f} W/m²; Q oceànic: {mean_q:+.6f} W/m²')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base', type=Path, default=ROOT)
    parser.add_argument('--output', type=Path, default=ROOT / 'data')
    arguments = parser.parse_args()
    export(arguments.base.resolve(), arguments.output.resolve())

