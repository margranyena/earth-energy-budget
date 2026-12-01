# El balanç energètic de la Terra

Una exploració interactiva amb dades climàtiques de **Mar Aldomà Ninot**, a partir de la reanàlisi ERA5 de **2020–2024**. Projecte de FAMA, Universitat de les Illes Balears.

## Contingut

- Radiació solar absorbida, radiació infraroja sortint i radiació neta segons la latitud.
- Animacions dels 12 mesos climatològics de radiació neta i flux net de calor aire-mar.
- Dos globus interactius de les mitjanes dels cinc anys.
- Transports meridionals de calor total, atmosfèric i oceànic.
- Mètodes, limitacions, resultats numèrics i scripts Python per reproduir l'anàlisi.

El selector **CAT / ENG**, a dalt a la dreta, canvia l'idioma de tota la interfície, les llegendes, els controls i els textos explicatius. L'idioma inicial és el català; el navegador recorda l'elecció quan permet l'emmagatzematge local. El canvi conserva el mes seleccionat i la posició dels globus. El web utilitza HTML, CSS, JavaScript i dades locals, sense compilació ni dependències JavaScript externes.

## Previsualització local

Fes doble clic a **preview.html**. Aquest fitxer inclou les dades i el codi per explorar les visualitzacions sense iniciar cap servidor.

També pots executar `python start_preview.py` des d'aquesta carpeta, o executar aquest script a Spyder. Obre **http://127.0.0.1:18873**. Per aturar el servidor, prem Ctrl+C o interromp l'execució.

La versió publicada utilitza `index.html` i carrega els fitxers de dades quan els necessita. Obrir directament aquest fitxer pot impedir les peticions de dades locals; per revisar-lo, utilitza `preview.html` o el servidor.

## Publicació a GitHub Pages

1. Crea un repositori, per exemple `earth-energy-budget`.
2. Puja el **contingut** d'aquesta carpeta, amb `index.html` a l'arrel i mantenint les carpetes `data/` i `code/`.
3. A **Settings → Pages**, selecciona **Deploy from a branch**, branca **main**, carpeta **/(root)**, i desa.
4. L'adreça serà habitualment `https://EL-TEU-USUARI.github.io/earth-energy-budget/`.

Els camins dels recursos són relatius i funcionen també dins un subdirectori de GitHub Pages.

## Dades i interpretació

Font: [ERA5 monthly averaged data on single levels](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels-monthly-means), Copernicus Climate Change Service / ECMWF.

Els càlculs originals utilitzen una graella global de 0,25°. Els mapes i globus prenen un punt de cada quatre en latitud i longitud, de manera que la graella de visualització és d'1°: no són cel·les novament promitjades. Els valors es mostren arrodonits a 0,1 W m⁻². Els perfils latitudinals i els estadístics resum conserven els càlculs originals.

Cada camp climatològic mensual és la mitjana de cinc ocurrències d'aquell mes. El camp anual dona el mateix pes als 60 mesos. Els mapes mostren els fluxos **originals**, sense corregir els desequilibris mitjans. Les escales fixes són de ±250 W m⁻² per als mapes radiatius mensuals, ±150 W m⁻² per al globus radiatiu mitjà i ±300 W m⁻² per al flux aire-mar; les consultes interactives mostren els valors mostrejats encara que superin aquests límits.

Els transports de calor cap al nord s'estimen integrant els balanços zonals corregits des del pol sud. Per al transport total, se sostreu la radiació neta mitjana global. Per a l'oceànic, se sostreu el flux mitjà oceànic als punts oceànics i s'assigna zero als punts terrestres abans de fer la mitjana zonal. El transport atmosfèric és el residu. Aquestes estimacions no resolen l'emmagatzematge regional de calor ni els errors regionals dels fluxos.

La referència d'aproximadament 1,2 PW correspon a la circulació de bolcada atlàntica; l'estimació oceànica del web inclou totes les conques.

El perfil radiatiu ombreja l'excedent i el dèficit entre ASR i OLR. Un desequilibri planetari positiu pot representar acumulació d'energia; no és, per si mateix, un error de conservació. Les inconsistències de la reanàlisi són una limitació addicional que no s'ha quantificat aquí.

## Reproducció

`code/` conté els scripts originals de l'anàlisi i de l'exportació. Instal·la les biblioteques amb `python -m pip install -r requirements.txt`. Els scripts utilitzen la carpeta del repositori com a `BASE`. Descarrega els NetCDF originals d'ERA5 al CDS amb les variables indicades als scripts, a `dades/ERA5_fluxos_2020_2024.nc` i `dades/ERA5_land_sea_mask.nc`. Executa `code/01_balanc_radiatiu.py`, `code/02_transports_i_mapa_TOA.py` i `code/03_prepara_dades_web.py`, en aquest ordre. El tercer script exporta els 12 mapes mensuals, els mapes mitjans i els perfils a `data/`. Els NetCDF originals i les credencials no s'inclouen al repositori.

## Controls i accessibilitat

- Mapes: botó Reprodueix/Pausa i selector de mes; passa el cursor per consultar valors.
- Globus: arrossega per girar; roda o pessiga per ampliar; gir automàtic opcional.
- Teclat del globus: fletxes per girar, +/− per ampliar i reduir, i Home per restablir la vista.
- Les animacions comencen quan les actives, es pausen quan el mapa surt de la pantalla i s'aturen quan s'amaga la pestanya.
- Els globus WebGL disposen d'una alternativa de renderització per programari.

## Referències i crèdits

- ERA5 / Copernicus Climate Change Service: dades.
- Natural Earth: línia de costa d'escala 1:110 milions, de domini públic; coordenades arrodonides a tres decimals.
- Hersbach et al. (2020): [doi:10.1002/qj.3803](https://doi.org/10.1002/qj.3803).
- Fasullo i Trenberth (2008): [doi:10.1175/2007JCLI1936.1](https://doi.org/10.1175/2007JCLI1936.1).
- Forster et al. (2021), IPCC AR6 WGI, capítol 7: [balanç energètic](https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/).
- Trenberth i Fasullo (2017): [doi:10.1002/2016GL072475](https://doi.org/10.1002/2016GL072475).
- Fox-Kemper et al. (2021): IPCC AR6 WGI, capítol 9, [figura 9.4](https://www.ipcc.ch/report/ar6/wg1/figures/chapter-9/figure-9-4/).
- Mayer et al. (2021): [doi:10.1175/JCLI-D-20-0676.1](https://doi.org/10.1175/JCLI-D-20-0676.1).

L'interval de cinc anys descriu una mitjana i un cicle estacional; no s'hi infereix una tendència ni una atribució al canvi climàtic.
