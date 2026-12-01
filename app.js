'use strict';
const englishText = {
  "Flux net de calor aire-mar": "Net air–sea heat flux",
  "Radiació neta al límit superior de l'atmosfera": "Net radiation at the top of the atmosphere",
  "Explora el balanç radiatiu de la Terra i l'intercanvi de calor entre atmosfera i oceà amb mapes ERA5 interactius, animacions estacionals i globus 3D de 2020–2024.": "Explore Earth's radiation budget and ocean-atmosphere heat exchange with interactive ERA5 maps, seasonal animations and 3D globes for 2020–2024.",
  "El balanç energètic de la Terra · Mar Aldomà Ninot": "Earth's Energy Budget · Mar Aldomà Ninot",
  "Ves a les visualitzacions": "Skip to the visualisations",
  "El balanç energètic de la Terra, inici": "Earth's Energy Budget, home",
  "Terra / Energia": "Earth / Energy",
  "Navegació principal": "Main navigation",
  "Radiació": "Radiation",
  "Transport de calor": "Heat transport",
  "Intercanvi aire-mar": "Ocean exchange",
  "Mètodes": "Methods",
  "REANÀLISI ERA5 · 2020–2024": "ERA5 REANALYSIS · 2020–2024",
  "El balanç": "Earth's",
  "energètic de la Terra.": "energy budget.",
  "Arriba llum solar. S'escapa calor.": "Sunlight arrives. Heat escapes.",
  "L'atmosfera i l'oceà connecten els dos processos.": "Atmosphere and ocean connect the two.",
  "Una exploració d'on guanya energia el nostre planeta, on en perd i com es transporta la calor entre els tròpics i els pols.": "An exploration of where our planet gains energy, where it loses it, and how heat moves between the tropics and the poles.",
  "Un projecte amb dades climàtiques de": "A climate data project by",
  "FAMA · Universitat de les Illes Balears": "FAMA · University of the Balearic Islands",
  "Resultats principals de la mitjana dels cinc anys": "Key results from the five-year mean",
  "Radiació neta global": "Global net radiation",
  "+0,503": "+0.503",
  "Energia entrant menys energia sortint": "Energy in minus energy out",
  "Màxim transport cap al nord": "Peak northward transport",
  "5,31": "5.31",
  "Atmosfera i oceà conjuntament": "Atmosphere and ocean combined",
  "Transport oceànic a 26° N": "Ocean transport at 26° N",
  "1,65": "1.65",
  "Conjunt de les conques oceàniques": "All ocean basins combined",
  "EL BALANÇ DEL PLANETA": "THE PLANETARY BALANCE",
  "On guanya energia": "Where Earth gains",
  "la Terra i on en perd.": "and loses energy.",
  "Els tròpics absorbeixen més energia solar de la que emeten com a radiació infraroja. Prop dels pols, el balanç s'inverteix.": "The tropics absorb more solar energy than they emit as infrared radiation. Near the poles, the balance reverses.",
  "La mitjana al llarg de cada paral·lel permet veure aquest contrast. Una radiació neta positiva indica que el sistema terrestre guanya energia; els valors negatius indiquen que en perd.": "Average around each latitude to reveal this contrast. Positive net radiation means the Earth system gains energy; negative values mean it loses energy.",
  "Radiació segons la latitud": "Radiation by latitude",
  "Mitjana 2020–2024": "2020–2024 mean",
  "Llegenda de radiació": "Radiation legend",
  "Radiació solar absorbida": "Absorbed solar radiation",
  "Radiació infraroja sortint": "Outgoing longwave radiation",
  "Radiació neta": "Net radiation",
  "Carregant el perfil de radiació…": "Loading the radiation profile…",
  "En la mitjana dels cinc anys, hi ha un guany d'energia entre aproximadament": "The five-year mean gains energy between approximately",
  "36,2° S i 37,4° N": "36.2° S and 37.4° N",
  ". Passa el cursor per la gràfica per consultar una latitud.": ". Move over the chart to inspect a latitude.",
  "SEGUEIX LES ESTACIONS": "FOLLOW THE SEASONS",
  "El balanç canvia": "The balance shifts",
  "amb la llum solar.": "with the sunlight.",
  "Cada mes és la mitjana dels cinc anys. Observa com l'excedent d'energia es desplaça cap a l'hemisferi on és estiu.": "Each month is averaged over five years. Watch the energy surplus migrate towards the summer hemisphere.",
  "Gener": "January",
  "Mapa mensual de radiació neta": "Monthly net radiation map",
  "Carregant: Gener…": "Carregant: January…",
  "Radiació neta · W m⁻²": "Net radiation · W m⁻²",
  "Pèrdua d'energia": "Energy loss",
  "Guany d'energia": "Energy gain",
  "Reprodueix l'animació de radiació neta": "Play net radiation animation",
  "Reprodueix": "Play",
  "Mes de la radiació neta": "Net radiation month",
  "Gen": "Jan",
  "Abr": "Apr",
  "Mai": "May",
  "Ago": "Aug",
  "Set": "Sep",
  "Des": "Dec",
  "LA VISIÓ DELS CINC ANYS": "THE FIVE-YEAR PICTURE",
  "Un planeta de": "A planet of",
  "contrastos.": "contrasts.",
  "Explora el balanç radiatiu mitjà sobre un globus. L'excedent tropical i el dèficit polar són el rerefons de la circulació atmosfèrica i oceànica.": "Explore the mean radiation budget on a globe. The tropical surplus and polar deficit form the backdrop to atmospheric and ocean circulation.",
  "Radiació neta global ponderada per l'àrea": "Area-weighted global net radiation",
  "Aquest és el camp mitjà de radiació original. El desequilibri global només s'elimina per estimar el transport de calor.": "This is the original mean radiation field. The global imbalance is removed only when estimating heat transport.",
  "Globus 3D interactiu de radiació neta mitjana. Arrossega o utilitza les fletxes per girar; més i menys per ampliar i reduir.": "Interactive 3D globe of mean net radiation. Drag or use arrow keys to rotate; plus and minus to zoom.",
  "Carregant la mitjana anual…": "Loading the annual mean…",
  "Gir automàtic": "Auto-rotate",
  "Restableix la vista": "Reset view",
  "Arrossega per girar · roda o pessiga per ampliar": "Drag to rotate · scroll or pinch to zoom",
  "EL TRANSPORT DE CALOR AL PLANETA": "MOVING HEAT AROUND THE PLANET",
  "L'atmosfera i l'oceà": "The atmosphere",
  "es reparteixen la feina.": "and ocean share the work.",
  "L'excedent d'energia tropical és només una part de la història. Els vents i els corrents redistribueixen calor cap a les regions amb dèficit radiatiu.": "A tropical energy surplus cannot tell the whole story. Winds and currents redistribute heat towards regions with a radiative deficit.",
  "Aquests transports s'estimen a partir dels balanços energètics corregits. Els valors positius indiquen transport cap al nord; els negatius, cap al sud. Un petawatt equival a 10¹⁵ watts.": "These transports are inferred from the corrected energy budgets. Positive values are northward; negative values are southward. One petawatt is 10¹⁵ watts.",
  "Transport de calor cap al nord": "Northward heat transport",
  "Atmosfera": "Atmosphere",
  "Oceà": "Ocean",
  "Carregant els transports de calor…": "Loading heat transports…",
  "L'ESCALA GLOBAL": "THE GLOBAL SCALE",
  "Unes 265 vegades": "About 265 times",
  "el consum energètic humà.": "human energy use.",
  "El màxim transport cap al nord és de": "The peak northward transport is",
  "5,31 PW a 36,75° N": "5.31 PW at 36.75° N",
  ". Com a referència, l'exercici considera un consum energètic humà global de 20 TW.": ". For perspective, the assignment's reference for global human energy use is 20 TW.",
  "A 26° NORD": "AT 26° NORTH",
  "Un transport compartit": "A shared transport",
  "de 5,07 PW.": "of 5.07 PW.",
  "Oceà: 32,5 per cent; atmosfera: 67,5 per cent": "Ocean 32.5 percent; atmosphere 67.5 percent",
  "32,5%": "32.5%",
  "1,649 PW": "1.649 PW",
  "67,5%": "67.5%",
  "3,420 PW": "3.420 PW",
  "A TRAVÉS DE LA SUPERFÍCIE DE LA MAR": "ACROSS THE SEA SURFACE",
  "On absorbeix calor": "Where the ocean",
  "l'oceà i on en cedeix.": "takes in heat—and gives it back.",
  "La radiació solar, la infraroja, l'evaporació i l'intercanvi de calor sensible formen el flux net de calor aire-mar. El vermell indica que la calor entra a l'oceà; el blau, que en surt.": "Sunlight, infrared radiation, evaporation and sensible heat exchange combine into the net air–sea heat flux. Red means heat enters the ocean; blue means heat leaves it.",
  "Flux net de calor cap a l'oceà": "Net heat flux into the ocean",
  "Mapa mensual del flux net de calor aire-mar": "Monthly net air–sea heat flux map",
  "Flux net de calor aire-mar · W m⁻²": "Net air–sea heat flux · W m⁻²",
  "Pèrdua de calor de l'oceà": "Ocean heat loss",
  "Guany de calor de l'oceà": "Ocean heat gain",
  "Reprodueix l'animació del flux de calor aire-mar": "Play air–sea heat flux animation",
  "Mes del flux de calor aire-mar": "Air–sea heat flux month",
  "Climatologia mensual · 2020–2024. Els continents estan emmascarats. El mapa se centra en el Pacífic per mostrar sencera la regió equatorial de guany de calor.": "Monthly climatology · 2020–2024. Continents are masked. The map is centred on the Pacific to keep the equatorial heat-gain region together.",
  "Corrents càlids, forta pèrdua de calor": "Warm currents, strong heat loss",
  "El corrent del Golf i el Kuroshio cedeixen calor quan l'aigua càlida entra en contacte amb aire fred i sec, especialment a l'hivern.": "The Gulf Stream and Kuroshio release heat as warm water encounters cold, dry air, especially in winter.",
  "Aigua freda, guany net de calor": "Cold water, net heat gain",
  "L'aflorament equatorial i costaner porta aigua freda a la superfície i contribueix a configurar les regions on l'oceà absorbeix calor neta.": "Equatorial and coastal upwelling brings cold water to the surface, shaping regions of net ocean heat uptake.",
  "EL PATRÓ ANUAL DE L'OCEÀ": "THE OCEAN'S ANNUAL PATTERN",
  "Un intercanvi marcat": "An exchange",
  "per la circulació.": "shaped by circulation.",
  "Segueix la franja de guany de calor al Pacífic equatorial i cerca després la pèrdua de calor a l'est del Japó i de l'Amèrica del Nord.": "Follow the ribbon of heat gain along the equatorial Pacific, then look for heat loss east of Japan and North America.",
  "Aquests patrons regionals sorgeixen de la interacció entre els corrents oceànics, la temperatura superficial, els vents, la humitat i els núvols.": "These regional patterns emerge from the interaction of ocean currents, surface temperature, winds, humidity and clouds.",
  "Aquest globus mostra el flux superficial original. La seva mitjana oceànica s'elimina per estimar el transport meridional de calor de l'oceà.": "This globe shows the original surface flux. Its ocean mean is removed when estimating the ocean's meridional heat transport.",
  "Globus 3D interactiu del flux mitjà de calor aire-mar. Arrossega o utilitza les fletxes per girar; més i menys per ampliar i reduir.": "Interactive 3D globe of mean air–sea heat flux. Drag or use arrow keys to rotate; plus and minus to zoom.",
  "DARRERE LES VISUALITZACIONS": "BEHIND THE VISUALS",
  "Dades, mètodes": "Data, methods",
  "i perspectiva.": "and perspective.",
  "Seixanta camps mensuals. Dos balanços energètics. Un sistema climàtic connectat.": "Sixty monthly fields. Two energy budgets. One connected climate system.",
  "Les dades": "The data",
  "Reanàlisi ERA5 de mitjanes mensuals, del gener de 2020 al desembre de 2024. Els càlculs utilitzen una graella global de 0,25°. Els mapes i globus mostregen aquesta graella a 1° per visualitzar-la; els perfils latitudinals conserven els càlculs originals.": "ERA5 monthly averaged reanalysis, January 2020–December 2024. The calculations use a global 0.25° grid. Maps and globes sample this grid at 1° for display; the latitude profiles retain the original calculations.",
  "La climatologia mensual fa la mitjana dels cinc geners, els cinc febrers, etc. La mitjana anual dona el mateix pes als 60 mesos.": "A monthly climatology averages the five Januaries, five Februaries, and so on. The annual mean gives equal weight to all 60 months.",
  "El conveni de signes": "The sign convention",
  "N = radiació solar absorbida − radiació infraroja sortint": "N = absorbed solar − outgoing longwave",
  "Q = radiació solar neta + radiació infraroja neta + calor latent + calor sensible": "Q = net shortwave + net longwave + latent + sensible",
  "Com s'estimen els transports": "How the transports are estimated",
  "Primer se sostreu la mitjana global de radiació neta ponderada per l'àrea. Després s'integra la radiació corregida al sud de cada latitud, ponderada per l'àrea de cada franja latitudinal. Així s'estima el transport total cap al nord.": "First, subtract the area-weighted global mean of net radiation. Accumulate the corrected radiation south of each latitude, weighted by the area of each latitude band. This gives the inferred total northward transport.",
  "corregida": "corrected",
  "Per a l'oceà, se sostreu la mitjana oceànica del flux superficial ponderada per l'àrea als punts oceànics, i s'assigna un valor zero als punts terrestres abans de fer la mitjana zonal i la integral. El transport atmosfèric és la diferència entre el total i l'oceànic.": "For the ocean, subtract the area-weighted ocean mean surface flux at ocean points and set land points to zero before the zonal average and integral. Atmospheric transport is the total minus the ocean estimate.",
  "Són estimacions basades en balanços. Eliminar la mitjana tanca la integral als pols, però no resol l'emmagatzematge regional d'energia ni els errors regionals dels fluxos. Tots els mapes i globus mostren els fluxos originals, sense sostreure'n la mitjana.": "These are budget-based estimates. Removing the mean closes the integral at the poles, but does not resolve regional energy storage or regional flux errors. The original fluxes, without mean removal, are shown on all maps and globes.",
  "Com interpretar els resultats": "What the numbers can—and cannot—tell us",
  "El flux superficial mitjà oceànic original és de +5,793 W m⁻². Pot combinar absorció real de calor i errors del producte de fluxos; no s'ha d'interpretar com una taxa observada independent d'escalfament oceànic.": "The original ocean-mean surface flux is +5.793 W m⁻². It can combine real heat uptake and flux-product errors; it should not be treated as an independent observed ocean-warming rate.",
  "Els mapes descriuen una mitjana de cinc anys i el seu cicle estacional. Aquest interval curt no permet inferir una tendència ni atribuir canvis al canvi climàtic.": "The maps describe a five-year mean and its seasonal cycle. No trend or climate-change attribution is inferred from this short interval.",
  "Explora les dades i el codi": "Explore the source",
  "Descripció de les dades": "Dataset description",
  "Perfils latitudinals · CSV": "Latitude profiles · CSV",
  "Resultats numèrics · CSV": "Numerical results · CSV",
  "Preparació de les dades · Python": "Data preparation · Python",
  "Referències": "References",
  "Trenberth & Fasullo · Transports de calor": "Trenberth & Fasullo · Heat transports",
  "IPCC AR6 · Fluxos aire-mar": "IPCC AR6 · Air–sea fluxes",
  "Mayer et al. · Balanços energètics d'ERA5": "Mayer et al. · ERA5 energy budgets",
  "Mar Aldomà Ninot · El balanç energètic de la Terra": "Mar Aldomà Ninot · Earth's Energy Budget",
  "ERA5 / Copernicus Climate Change Service · Línia de costa: Natural Earth": "ERA5 / Copernicus Climate Change Service · Coastlines: Natural Earth",
  "Torna a l'inici": "Back to top",
  "Activa JavaScript per explorar els mapes, les gràfiques i els globus. Els resultats numèrics també es poden descarregar en format CSV.": "Enable JavaScript to explore the maps, charts and globes. The numerical results remain available as downloadable CSV files.",
  "No s'ha pogut carregar": "Could not load",
  "Transport de calor cap al nord segons la latitud, amb les components total, atmosfèrica i oceànica.": "Northward heat transport by latitude, with total, atmosphere and ocean components.",
  "Radiació solar absorbida, radiació infraroja sortint i radiació neta segons la latitud.": "Absorbed solar radiation, outgoing longwave radiation and net radiation by latitude.",
  "Solar absorbida": "Absorbed solar",
  "Infraroja sortint": "Outgoing longwave",
  "Transport de calor cap al nord (PW)": "Northward heat transport (PW)",
  "Latitud": "Latitude",
  "Flux radiatiu (W m⁻²)": "Radiative flux (W m⁻²)",
  "climatologia mensual 2020–2024": "2020–2024 monthly climatology",
  "No s’ha pogut carregar aquest mes. Torna’l a seleccionar per reintentar-ho.": "This month could not be loaded. Select it again to retry.",
  "Terra": "Land",
  "Globus WebGL no disponible:": "WebGL globe unavailable:",
  "La longitud del perfil latitudinal no és l’esperada.": "Unexpected latitude profile length.",
  "No s’ha pogut carregar el globus. Actualitza la pàgina per reintentar-ho.": "The globe could not be loaded. Refresh to retry.",
  "Obre preview.html o inicia el servidor local inclòs per carregar les dades.": "Open preview.html or start the included local server to load the data.",
  "No s’han pogut carregar les dades. Actualitza la pàgina per reintentar-ho.": "The data could not be loaded. Refresh to retry.",
  "Pausa": "Pause",
  "Atura el gir": "Pause rotation",
  "Idioma": "Language",
  "El transport de calor modera els contrastos tèrmics entre latituds. Prop de l'equador, els cims freds dels núvols alts redueixen la radiació infraroja que arriba a l'espai.": "Heat transport moderates temperature contrasts between latitudes. Near the equator, the cold tops of high clouds reduce the infrared radiation reaching space.",
  "L'ombrejat càlid indica excedent radiatiu; el blau, dèficit.": "Warm shading marks a radiative surplus; blue shading marks a deficit.",
  "Font": "Source",
  "Climatologia mensual · 2020–2024. Escala fixa de ±250 W m⁻² durant tot l'any; els valors que la superen utilitzen els colors extrems. Passa el cursor pel mapa per consultar-ne el valor.": "Monthly climatology · 2020–2024. A fixed ±250 W m⁻² scale throughout the year; values beyond it use the end colours. Move over the map to inspect a value.",
  "L'atmosfera domina a latituds mitjanes i altes. L'oceà té més pes relatiu als tròpics de l'hemisferi nord.": "The atmosphere dominates at middle and high latitudes. The ocean has a larger relative role in the Northern Hemisphere tropics.",
  "L'estimació inclou tots els oceans. La referència d'uns 1,2 PW correspon només a la circulació de bolcada atlàntica; no són estimacions directament equivalents.": "The estimate includes all oceans. The reference of about 1.2 PW applies only to the Atlantic overturning circulation; the estimates are not directly equivalent.",
  "Els fluxos originals d'ERA5 són positius cap avall. N positiu indica guany d'energia del sistema terrestre; Q positiu, guany de calor de l'oceà. L'OLR s'expressa positiva cap a l'espai.": "The original ERA5 fluxes are positive downwards. Positive N means an energy gain for the Earth system; positive Q means ocean heat gain. OLR is expressed as positive towards space.",
  "La radiació neta global és de +0,503 W m⁻² (2020–2024), davant dels +0,79 W m⁻² estimats per l'IPCC per a 2006–2018. Tenen el mateix signe i ordre de magnitud, però els períodes i les metodologies són diferents.": "Global net radiation is +0.503 W m⁻² (2020–2024), compared with the IPCC estimate of +0.79 W m⁻² for 2006–2018. They have the same sign and order of magnitude, but cover different periods and use different methods.",
  "Un balanç positiu pot representar acumulació d'energia. Les inconsistències de la reanàlisi són una limitació diferent: aquí no n'hem quantificat l'efecte.": "A positive balance can represent energy accumulation. Reanalysis inconsistencies are a separate limitation: their effect has not been quantified here.",
  "Copernicus Climate Data Store · ERA5": "Copernicus Climate Data Store · ERA5",
  "Hersbach et al. (2020) · La reanàlisi ERA5": "Hersbach et al. (2020) · The ERA5 reanalysis",
  "Fasullo i Trenberth (2008) · Balanç i transports": "Fasullo and Trenberth (2008) · Energy budget and transports",
  "Trenberth i Fasullo (2017) · Transports de calor": "Trenberth and Fasullo (2017) · Heat transports",
  "IPCC AR6, capítol 7 · Desequilibri energètic": "IPCC AR6, Chapter 7 · Earth’s energy imbalance",
  "IPCC AR6, capítol 9 · Fluxos aire-mar": "IPCC AR6, Chapter 9 · Air–sea fluxes",
  "Mayer et al. (2021) · Balanços energètics d'ERA5": "Mayer et al. (2021) · ERA5 energy budgets",
  "Carregant: Gener.": "Loading: January."
};

let language = 'ca';
const staticLanguageBindings = [];
const englishMonths = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function t(catalan) { return language === 'en' ? (englishText[catalan] ?? catalan) : catalan; }
function monthLabel(month) { return language === 'en' ? englishMonths[month] : metadata.months[month]; }
function initialiseLanguage() {
  const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('script,style')) continue;
    const original=node.nodeValue, phrase=original.trim();
    if (Object.prototype.hasOwnProperty.call(englishText,phrase)) staticLanguageBindings.push({node,original,phrase});
  }
  document.querySelectorAll('[aria-label], [title], meta[name="description"]').forEach(node=>{
    ['aria-label','title','content'].forEach(attribute=>{
      const original=node.getAttribute(attribute);
      if(original && Object.prototype.hasOwnProperty.call(englishText,original)) staticLanguageBindings.push({node,attribute,original,phrase:original});
    });
  });
  document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
  let preferred='ca';
  try { preferred=localStorage.getItem('energy-budget-language') || 'ca'; } catch (_) {}
  setLanguage(preferred === 'en' ? 'en' : 'ca');
}
function setLanguage(next) {
  if (next !== 'ca' && next !== 'en') return;
  language=next;
  document.documentElement.lang=next;
  staticLanguageBindings.forEach(({node,attribute,original,phrase})=>{
    const value=original.replace(phrase,t(phrase));
    if(attribute) node.setAttribute(attribute,value); else if(node.isConnected) node.nodeValue=value;
  });
  document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===next)));
  try { localStorage.setItem('energy-budget-language',next); } catch (_) {}
  refreshLanguageViews();
}
function refreshLanguageViews() {
  if (!metadata || !profiles) return;
  $('#stat-imbalance').innerHTML=`${signed(metadata.summary.global_net_radiation_wm2,3)} <small>W m⁻²</small>`;
  $('#stat-transport').innerHTML=`${numberLabel(Math.max(...profiles.total_transport),2)} <small>PW</small>`;
  $('#stat-ocean').innerHTML=`${numberLabel(profiles.ocean_transport[profiles.latitude.indexOf(26)],2)} <small>PW</small>`;
  makeChart($('#radiation-chart'));makeChart($('#transport-chart'),true);
  for (const view of window.energyBudget?.seasons ?? []) {
    view.output.textContent=monthLabel(view.month);
    view.canvas.setAttribute('aria-label',`${t(metadata.fields[view.field].label)}, ${monthLabel(view.month)}, ${language==='ca'?'climatologia mensual':'monthly climatology'} 2020–2024`);
    view.setPlaying(view.playing);
    view.tooltip.hidden=true;
    if(view.loading) view.status.textContent=`${language==='ca'?'Carregant:':'Loading:'} ${monthLabel(view.month)}…`;
  }
  for (const globe of window.energyBudget?.globes ?? []) {
    globe.setAuto(globe.auto);
    globe.probe.textContent=t('Arrossega per girar · roda o pessiga per ampliar');
  }
  $$('.map-status,.globe-status,.error-message').forEach(node=>{
    if(node.hidden) return;
    const phrase=node.textContent;
    const original=Object.prototype.hasOwnProperty.call(englishText,phrase)?phrase:Object.keys(englishText).find(key=>englishText[key]===phrase);
    if(original) node.textContent=t(original);
  });
}


const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const DEG = Math.PI / 180;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const wrapLongitude = v => ((v + 180) % 360 + 360) % 360 - 180;
const numberLabel = (v, digits = 1) => v.toFixed(digits).replace('.', language === 'ca' ? ',' : '.');
const signed = (v, digits = 1) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${numberLabel(Math.abs(v),digits)}`;
const latitudeLabel = v => Math.abs(v) < 0.001 ? '0°' : `${numberLabel(Math.abs(v),Number.isInteger(v) ? 0 : 2)}° ${v < 0 ? 'S' : 'N'}`;
const longitudeLabel = v => `${numberLabel(Math.abs(v),1)}° ${v < 0 ? (language === 'ca' ? 'O' : 'W') : 'E'}`;
const cache = new Map();
let metadata, profiles, coastlines;

const palettes = {
  toa_net: ['#313695', '#4575b4', '#74add1', '#abd9e9', '#e0f3f8', '#ffffbf', '#fee090', '#fdae61', '#f46d43', '#d73027', '#a50026'],
  surface_net: ['#053061', '#2166ac', '#4393c3', '#92c5de', '#d1e5f0', '#f7f7f7', '#fddbc7', '#f4a582', '#d6604d', '#b2182b', '#67001f']
};

function fetchJSON(path) {
  if (window.__embeddedEnergyData && Object.prototype.hasOwnProperty.call(window.__embeddedEnergyData,path)) return Promise.resolve(window.__embeddedEnergyData[path]);
  if (!cache.has(path)) cache.set(path, fetch(path).then(response => {
    if (!response.ok) throw new Error(`No s'ha pogut carregar ${path} (${response.status}).`);
    return response.json();
  }).catch(error => { cache.delete(path); throw error; }));
  return cache.get(path);
}

function getField(field, month) {
  const name = month === 'mean' ? 'mean' : String(month + 1).padStart(2, '0');
  return fetchJSON(`data/${field}/${name}.json`);
}

function hexToRGB(hex) { return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); }
function colorAt(field, amount) {
  const colors = palettes[field];
  const n = clamp(amount, 0, 1) * (colors.length - 1);
  const i = Math.min(colors.length - 2, Math.floor(n));
  const a = hexToRGB(colors[i]), b = hexToRGB(colors[i + 1]);
  return a.map((v, k) => Math.round(v + (b[k] - v) * (n - i)));
}
function colorTable(field) {
  return Uint32Array.from({length: 1024}, (_, i) => {
    const [r, g, b] = colorAt(field, i / 1023);
    return (255 << 24) | (b << 16) | (g << 8) | r;
  });
}
function fieldSample(grid, longitude, latitude) {
  const iy = clamp(Math.round(latitude + 90), 0, 180);
  const ix = Math.round(wrapLongitude(longitude) + 180) % 360;
  return grid[iy][ix];
}

function svgNode(tag, attrs = {}, parent, text) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value));
  if (text !== undefined) node.textContent = text;
  if (parent) parent.appendChild(node);
  return node;
}

function radiationBands(latitudes, asr, olr) {
  const bands = {surplus: [], deficit: []};
  const append = (a, b) => {
    const difference = (a.asr - a.olr) + (b.asr - b.olr);
    if (difference !== 0) bands[difference > 0 ? 'surplus' : 'deficit'].push([a, b]);
  };
  for (let i = 0; i < latitudes.length - 1; i++) {
    const a = {lat: latitudes[i], asr: asr[i], olr: olr[i]};
    const b = {lat: latitudes[i + 1], asr: asr[i + 1], olr: olr[i + 1]};
    const da = a.asr - a.olr, db = b.asr - b.olr;
    if (da * db < 0) {
      const fraction = da / (da - db);
      const value = a.asr + fraction * (b.asr - a.asr);
      const crossing = {lat: a.lat + fraction * (b.lat - a.lat), asr: value, olr: value};
      append(a, crossing); append(crossing, b);
    } else append(a, b);
  }
  return bands;
}

function makeChart(container, transport = false) {
  container.replaceChildren();
  const mobile = container.clientWidth < 620;
  const w = transport ? 550 : mobile ? 540 : 1060;
  const h = transport ? 740 : mobile ? 430 : 460;
  const m = {left: transport ? 70 : mobile ? 78 : 74, right: 25, top: 30, bottom: 70};
  const pw = w - m.left - m.right, ph = h - m.top - m.bottom;
  const fontSize = mobile ? 24 : 17;
  const svg = svgNode('svg', {viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': transport ? t('Transport de calor cap al nord segons la latitud, amb les components total, atmosfèrica i oceànica.') : t('Radiació solar absorbida, radiació infraroja sortint i radiació neta segons la latitud.')}, container);
  const plot = svgNode('g', {transform: `translate(${m.left},${m.top})`}, svg);
  const x = transport ? v => (v + 6) / 12 * pw : v => (v + 90) / 180 * pw;
  const y = transport ? v => (90 - v) / 180 * ph : v => (350 - v) / 500 * ph;
  const xTicks = transport ? [-6, -3, 0, 3, 6] : [-90, -60, -30, 0, 30, 60, 90];
  const yTicks = transport ? [-90, -60, -30, 0, 30, 60, 90] : [-100, 0, 100, 200, 300];
  xTicks.forEach(tick => {
    svgNode('line', {x1:x(tick),x2:x(tick),y1:0,y2:ph,stroke:'#edf0f2','stroke-width':1}, plot);
    svgNode('text', {x:x(tick),y:ph+30,'text-anchor':'middle',fill:'#526772','font-size':fontSize}, plot, transport ? tick : latitudeLabel(tick).replace(' ', ''));
  });
  yTicks.forEach(tick => {
    svgNode('line', {x1:0,x2:pw,y1:y(tick),y2:y(tick),stroke:tick===0?'#93a4ae':'#edf0f2','stroke-width':1,'stroke-dasharray':tick===0?'5 4':'none'}, plot);
    svgNode('text', {x:-13,y:y(tick)+6,'text-anchor':'end',fill:'#526772','font-size':fontSize}, plot, transport ? latitudeLabel(tick).replace(' ', '') : tick);
  });
  svgNode('line', {x1:0,x2:pw,y1:ph,y2:ph,stroke:'#9aaab3'}, plot);
  if (transport) svgNode('line', {x1:x(0),x2:x(0),y1:0,y2:ph,stroke:'#9aaab3'}, plot);
  const definitions = transport ? [
    ['total_transport','Total','#1e2a31'], ['atmosphere_transport',t('Atmosfera'),'#c94944'], ['ocean_transport',t('Oceà'),'#6652a3']
  ] : [['asr',t('Solar absorbida'),'#db930b'], ['olr',t('Infraroja sortint'),'#7a61aa'], ['net_radiation',t('Radiació neta'),'#1e2a31']];
  const latitudes = profiles.latitude;
  const pathFor = key => latitudes.map((lat,i) => `${i ? 'L':'M'}${(transport?x(profiles[key][i]):x(lat)).toFixed(2)},${(transport?y(lat):y(profiles[key][i])).toFixed(2)}`).join(' ');
  if (!transport) {
    const bands = radiationBands(latitudes, profiles.asr, profiles.olr);
    for (const [kind, strips] of Object.entries(bands)) {
      const d = strips.map(([a, b]) => `M${x(a.lat)},${y(a.asr)} L${x(b.lat)},${y(b.asr)} L${x(b.lat)},${y(b.olr)} L${x(a.lat)},${y(a.olr)} Z`).join(' ');
      svgNode('path', {d, class: `radiation-${kind}`, fill: kind === 'surplus' ? '#e5a247' : '#4a91bc', 'fill-opacity': .18, 'pointer-events': 'none'}, plot);
    }
  }
  if (transport) svgNode('path', {d:`M${x(0)},${y(-90)} ${pathFor('ocean_transport').replace(/^M/,'L')} L${x(0)},${y(90)} Z`,fill:'#6652a322'}, plot);
  definitions.forEach(([key, , color]) => svgNode('path', {d:pathFor(key),fill:'none',stroke:color,'stroke-width':transport?3.5:3,'stroke-linejoin':'round','stroke-linecap':'round'}, plot));
  svgNode('text', {x:m.left+pw/2,y:h-12,'text-anchor':'middle',fill:'#526772','font-size':fontSize}, svg, transport ? t('Transport de calor cap al nord (PW)') : t('Latitud'));
  svgNode('text', {transform:`translate(20,${m.top+ph/2}) rotate(-90)`,'text-anchor':'middle',fill:'#526772','font-size':fontSize}, svg, transport ? t('Latitud') : t('Flux radiatiu (W m⁻²)'));
  const cross = svgNode('line', {stroke:'#56707f','stroke-dasharray':'3 3','pointer-events':'none',visibility:'hidden'}, plot);
  const dots = definitions.map(([, , color]) => svgNode('circle', {r:5,fill:color,stroke:'white','stroke-width':2,visibility:'hidden','pointer-events':'none'}, plot));
  const overlay = svgNode('rect', {x:0,y:0,width:pw,height:ph,fill:'transparent',style:'cursor:crosshair'}, plot);
  const tip = document.createElement('div'); tip.className='chart-tip'; tip.hidden=true; container.appendChild(tip);
  function inspect(event) {
    const bounds = svg.getBoundingClientRect();
    const px=(event.clientX-bounds.left)/bounds.width*w-m.left;
    const py=(event.clientY-bounds.top)/bounds.height*h-m.top;
    const lat = transport ? 90-clamp(py/ph,0,1)*180 : clamp(px/pw,0,1)*180-90;
    const i=clamp(Math.round((lat+90)*4),0,latitudes.length-1);
    const position = transport?y(latitudes[i]):x(latitudes[i]);
    Object.entries(transport?{x1:0,x2:pw,y1:position,y2:position}:{x1:position,x2:position,y1:0,y2:ph}).forEach(([k,v])=>cross.setAttribute(k,v));
    cross.setAttribute('visibility','visible');
    dots.forEach((dot,j)=>{dot.setAttribute('cx',transport?x(profiles[definitions[j][0]][i]):position);dot.setAttribute('cy',transport?position:y(profiles[definitions[j][0]][i]));dot.setAttribute('visibility','visible');});
    tip.innerHTML=`<strong>${latitudeLabel(latitudes[i])}</strong>`+definitions.map(([key,label])=>`<div class="tip-row"><span>${label}</span><b>${signed(profiles[key][i],transport?3:1)}</b></div>`).join('')+`<span>${transport?'PW':'W m⁻²'}</span>`;
    tip.hidden=false;
    const localX=event.clientX-container.getBoundingClientRect().left;
    tip.style.left=`${clamp(localX+14,0,container.clientWidth-tip.offsetWidth)}px`;
    tip.style.top=`${Math.max(5,(event.clientY-bounds.top)-tip.offsetHeight-10)}px`;
  }
  overlay.addEventListener('pointermove',inspect);
  overlay.addEventListener('pointerleave',()=>{tip.hidden=true;cross.setAttribute('visibility','hidden');dots.forEach(d=>d.setAttribute('visibility','hidden'));});
  container.setAttribute('aria-busy','false');
}

function mollweideForward(lon, lat, center, width, height) {
  const lambda=wrapLongitude(lon-center)*DEG;
  const phi=lat*DEG;
  let theta=phi;
  if (Math.abs(lat)>89.999) theta=Math.sign(lat)*Math.PI/2;
  else for(let i=0;i<9;i++)theta-=(2*theta+Math.sin(2*theta)-Math.PI*Math.sin(phi))/(2+2*Math.cos(2*theta));
  return [width/2+width/2*lambda/Math.PI*Math.cos(theta),height/2-height/2*Math.sin(theta)];
}
function mollweideInverse(x,y,width,height,center) {
  const u=x/width*2-1, v=1-y/height*2;
  if(u*u+v*v>1+1e-10||Math.abs(v)>1+1e-10)return null;
  const theta=Math.asin(clamp(v,-1,1)), cs=Math.cos(theta);
  return [wrapLongitude(center+(Math.abs(cs)<1e-8?0:Math.PI*u/cs)/DEG),Math.asin(clamp((2*theta+Math.sin(2*theta))/Math.PI,-1,1))/DEG];
}
function drawMapOverlay(width,height,center) {
  const layer=document.createElement('canvas');layer.width=width;layer.height=height;
  const ctx=layer.getContext('2d');
  ctx.strokeStyle='#29434b38';ctx.lineWidth=.7;ctx.setLineDash([2,4]);
  function line(points){ctx.beginPath();let previous=null;for(const [lon,lat]of points){const p=mollweideForward(lon,lat,center,width,height);const relative=wrapLongitude(lon-center);if(!previous||Math.abs(relative-previous)>180)ctx.moveTo(...p);else ctx.lineTo(...p);previous=relative;}ctx.stroke();}
  for(let lat=-60;lat<=60;lat+=30)line(Array.from({length:361},(_,i)=>[center-179.999+i*359.998/360,lat]));
  for(let lon=-150;lon<=180;lon+=30)line(Array.from({length:181},(_,i)=>[center+lon,-90+i]));
  ctx.setLineDash([]);ctx.strokeStyle='#213c47b0';ctx.lineWidth=.85;
  coastlines.forEach(line);
  ctx.strokeStyle='#7f9199';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(width/2,height/2,width/2-.5,height/2-.5,0,0,Math.PI*2);ctx.stroke();
  return layer;
}

class SeasonalMap {
  constructor(root) {
    this.root=root;this.field=root.dataset.field;this.canvas=$('.season-map',root);this.ctx=this.canvas.getContext('2d');this.center=this.field==='surface_net'?180:0;
    this.month=0;this.playing=false;this.loading=false;this.generation=0;this.lut=colorTable(this.field);this.limit=(metadata.fields[this.field].monthly_color_limits ?? metadata.fields[this.field].color_limits)[1];
    this.status=$('.map-status',root);this.output=$('.current-month',root);this.slider=$('.month-slider',root);this.button=$('.play-button',root);this.tooltip=$('.map-tooltip',root);
    const w=this.canvas.width,h=this.canvas.height;this.indices=new Int32Array(w*h);this.indices.fill(-1);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const geo=mollweideInverse(x+.5,y+.5,w,h,this.center);if(geo){const iy=clamp(Math.round(geo[1]+90),0,180),ix=Math.round(wrapLongitude(geo[0])+180)%360;this.indices[y*w+x]=iy*360+ix;}}
    this.overlay=drawMapOverlay(w,h,this.center);
    this.slider.addEventListener('input',()=>{this.setPlaying(false);this.setMonth(Number(this.slider.value));});
    this.button.addEventListener('click',()=>this.setPlaying(!this.playing));
    this.canvas.addEventListener('pointermove',event=>this.inspect(event));this.canvas.addEventListener('pointerleave',()=>this.tooltip.hidden=true);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.setPlaying(false);});
    new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)this.setPlaying(false);}).observe(root);
  }
  async setMonth(month) {
    this.month=month;this.slider.value=month;this.output.textContent=monthLabel(month);this.canvas.setAttribute('aria-label',`${t(metadata.fields[this.field].label)}, ${monthLabel(month)}, ${language === 'ca' ? 'climatologia mensual' : 'monthly climatology'} 2020–2024`);
    const generation=++this.generation;this.loading=true;this.status.textContent=`${language === 'ca' ? 'Carregant:' : 'Loading:'} ${monthLabel(month)}…`;this.status.hidden=false;
    try {
      const grid=await getField(this.field,month);if(generation!==this.generation)return;
      this.grid=grid;this.draw();this.status.hidden=true;this.loading=false;
      getField(this.field,(month+1)%12).catch(()=>{});
    }catch(error){if(generation!==this.generation)return;this.loading=false;this.setPlaying(false);this.status.textContent=t('No s’ha pogut carregar aquest mes. Torna’l a seleccionar per reintentar-ho.');console.error(error);}
  }
  draw() {
    const w=this.canvas.width,h=this.canvas.height;
    const image=this.ctx.createImageData(w,h),pixels=new Uint32Array(image.data.buffer);
    const scale=1023/(2*this.limit);
    const packed=this.grid.flat().map(value=>value===null?0xffd9d9d9:this.lut[clamp(Math.round((value+this.limit)*scale),0,1023)]);
    for(let i=0;i<pixels.length;i++)if(this.indices[i]>=0)pixels[i]=packed[this.indices[i]];
    this.ctx.putImageData(image,0,0);this.ctx.drawImage(this.overlay,0,0);
  }
  setPlaying(value) {
    this.playing=value;clearInterval(this.timer);
    $('.play-button span',this.root).textContent=t(value?'Pausa':'Reprodueix');
    this.button.setAttribute('aria-label',language === 'ca' ? `${t(value?'Pausa':'Reprodueix')} l’animació ${this.field==='toa_net'?'de radiació neta':'del flux de calor aire-mar'}` : `${value?'Pause':'Play'} ${this.field==='toa_net'?'net radiation':'air–sea heat flux'} animation`);
    $('svg',this.button).innerHTML=value?'<path d="M5 4h4v12H5zM12 4h4v12h-4z"/>':'<path d="m7 4 9 6-9 6z"/>';
    if(value)this.timer=setInterval(()=>{if(!this.loading)this.setMonth((this.month+1)%12);},1000);
  }
  inspect(event) {
    if(!this.grid)return;
    const box=this.canvas.getBoundingClientRect(),x=(event.clientX-box.left)/box.width*this.canvas.width,y=(event.clientY-box.top)/box.height*this.canvas.height;
    const geo=mollweideInverse(x,y,this.canvas.width,this.canvas.height,this.center);
    if(!geo){this.tooltip.hidden=true;return;}
    const value=fieldSample(this.grid,...geo);
    this.tooltip.textContent=`${latitudeLabel(Math.round(geo[1]))}, ${longitudeLabel(geo[0])} · ${value===null?t('Terra'):signed(value)+' W m⁻²'}`;
    this.tooltip.hidden=false;
    this.tooltip.style.left=`${clamp(event.clientX-box.left+12,0,box.width-this.tooltip.offsetWidth)}px`;
    this.tooltip.style.top=`${Math.max(0,event.clientY-box.top-42)}px`;
  }
}

function makeTexture(field,grid) {
  const small=document.createElement('canvas');small.width=360;small.height=181;
  const ctx=small.getContext('2d'),image=ctx.createImageData(360,181),packed=new Uint32Array(image.data.buffer),lut=colorTable(field),limit=metadata.fields[field].color_limits[1];
  for(let y=0;y<181;y++)for(let x=0;x<360;x++){const value=grid[180-y][x];packed[y*360+x]=value===null?0xffd9d9d9:lut[clamp(Math.round((value+limit)/(2*limit)*1023),0,1023)];}
  ctx.putImageData(image,0,0);
  const texture=document.createElement('canvas');texture.width=1440;texture.height=720;
  const tc=texture.getContext('2d');tc.imageSmoothingEnabled=true;tc.drawImage(small,0,0,1440,720);
  tc.strokeStyle='#213743a8';tc.lineWidth=1.2;
  coastlines.forEach(line=>{tc.beginPath();let previous=null;for(const[lon,lat]of line){const x=(lon+180)/360*1440,y=(90-lat)/180*720;if(previous===null||Math.abs(lon-previous)>180)tc.moveTo(x,y);else tc.lineTo(x,y);previous=lon;}tc.stroke();});
  return texture;
}

class Globe {
  constructor(root,grid) {
    this.root=root;this.field=root.dataset.field;this.grid=grid;this.canvas=$('.globe-canvas',root);this.probe=$('.globe-probe',root);this.rotateButton=$('.rotate-button',root);
    this.startLon=this.field==='surface_net'?-150:12;this.startLat=this.field==='surface_net'?3:15;this.lon=this.startLon;this.lat=this.startLat;this.zoom=1;this.auto=false;this.visible=false;this.pointers=new Map();
    this.textureCanvas=makeTexture(this.field,grid);
    this.gl=this.canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
    if(this.gl){try{this.prepareWebGL();}catch(error){console.warn(t('Globus WebGL no disponible:'),error);this.canvas.replaceWith(this.canvas.cloneNode());this.canvas=$('.globe-canvas',root);this.gl=null;}}
    if(!this.gl){this.ctx=this.canvas.getContext('2d');this.canvas.width=420;this.canvas.height=420;const tc=this.textureCanvas.getContext('2d');this.texturePixels=tc.getImageData(0,0,1440,720).data;}
    this.bindControls();this.draw();$('.globe-status',root).hidden=true;
    new IntersectionObserver(entries=>{this.visible=entries[0].isIntersecting;if(!this.visible)this.lastTime=null;},{rootMargin:'100px'}).observe(root);
    const tick=time=>{if(this.auto&&this.visible&&!document.hidden){const delta=this.lastTime?Math.min(time-this.lastTime,100):0;this.lon=wrapLongitude(this.lon+delta*.005);this.draw();}this.lastTime=time;requestAnimationFrame(tick);};requestAnimationFrame(tick);
  }
  rotation() {
    const lon=this.lon*DEG,lat=this.lat*DEG,s=Math.sin,c=Math.cos;
    return [c(lon),0,-s(lon), -s(lat)*s(lon),c(lat),-s(lat)*c(lon), c(lat)*s(lon),s(lat),c(lat)*c(lon)];
  }
  prepareWebGL() {
    const gl=this.gl;
    const vertex='attribute vec2 a_position; void main(){gl_Position=vec4(a_position,0.0,1.0);}';
    const fragment=`precision highp float;uniform vec2 u_resolution;uniform float u_zoom;uniform mat3 u_rotation;uniform sampler2D u_texture;void main(){vec2 p=(gl_FragCoord.xy/u_resolution*2.0-1.0)/(0.86*u_zoom);float r2=dot(p,p);if(r2>1.0)discard;vec3 normal=vec3(p,sqrt(1.0-r2));vec3 geo=u_rotation*normal;float lon=atan(geo.x,geo.z);float lat=asin(clamp(geo.y,-1.0,1.0));vec2 uv=vec2(lon/6.28318530718+0.5,lat/3.14159265359+0.5);vec3 color=texture2D(u_texture,uv).rgb;float light=0.91+0.09*max(0.0,dot(normal,normalize(vec3(-0.35,0.4,1.0))));gl_FragColor=vec4(color*light,1.0);}`;
    const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;};
    const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));gl.useProgram(program);this.program=program;
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const attribute=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);
    this.rotationUniform=gl.getUniformLocation(program,'u_rotation');this.zoomUniform=gl.getUniformLocation(program,'u_zoom');
    gl.uniform2f(gl.getUniformLocation(program,'u_resolution'),this.canvas.width,this.canvas.height);
    gl.activeTexture(gl.TEXTURE0);const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,this.textureCanvas);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(program,'u_texture'),0);
  }
  draw() {
    if(this.gl){const gl=this.gl;gl.viewport(0,0,this.canvas.width,this.canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(this.program);gl.uniformMatrix3fv(this.rotationUniform,false,new Float32Array(this.rotation()));gl.uniform1f(this.zoomUniform,this.zoom);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return;}
    const w=this.canvas.width,h=this.canvas.height,im=this.ctx.createImageData(w,h),r=this.rotation(),t=this.texturePixels;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(x/w*2-1)/(.86*this.zoom),b=(1-y/h*2)/(.86*this.zoom),r2=a*a+b*b;if(r2>1)continue;const z=Math.sqrt(1-r2),gx=r[0]*a+r[3]*b+r[6]*z,gy=r[1]*a+r[4]*b+r[7]*z,gz=r[2]*a+r[5]*b+r[8]*z,lon=Math.atan2(gx,gz),lat=Math.asin(clamp(gy,-1,1)),tx=clamp(Math.floor((lon/(2*Math.PI)+.5)*1440),0,1439),ty=clamp(Math.floor((.5-lat/Math.PI)*720),0,719),ti=(ty*1440+tx)*4,i=(y*w+x)*4;im.data[i]=t[ti];im.data[i+1]=t[ti+1];im.data[i+2]=t[ti+2];im.data[i+3]=255;}
    this.ctx.putImageData(im,0,0);
  }
  setAuto(value){this.auto=value;this.rotateButton.setAttribute('aria-pressed',String(value));this.rotateButton.textContent=t(value?'Atura el gir':'Gir automàtic');this.lastTime=null;}
  inspect(event){const box=this.canvas.getBoundingClientRect(),a=((event.clientX-box.left)/box.width*2-1)/(.86*this.zoom),b=(1-(event.clientY-box.top)/box.height*2)/(.86*this.zoom),r2=a*a+b*b;if(r2>1){this.probe.textContent=t('Arrossega per girar · roda o pessiga per ampliar');return;}const z=Math.sqrt(1-r2),r=this.rotation(),gx=r[0]*a+r[3]*b+r[6]*z,gy=r[1]*a+r[4]*b+r[7]*z,gz=r[2]*a+r[5]*b+r[8]*z,lon=Math.atan2(gx,gz)/DEG,lat=Math.asin(clamp(gy,-1,1))/DEG,value=fieldSample(this.grid,lon,lat);this.probe.textContent=`${latitudeLabel(Math.round(lat))}, ${longitudeLabel(lon)} · ${value===null?t('Terra'):signed(value)+' W m⁻²'}`;}
  bindControls(){
    this.rotateButton.addEventListener('click',()=>this.setAuto(!this.auto));
    $('.reset-button',this.root).addEventListener('click',()=>{this.lon=this.startLon;this.lat=this.startLat;this.zoom=1;this.setAuto(false);this.draw();this.probe.textContent=t('Arrossega per girar · roda o pessiga per ampliar');});
    const distance=()=>{const p=[...this.pointers.values()];return p.length<2?0:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);};
    this.canvas.addEventListener('pointerdown',event=>{this.setAuto(false);this.pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});this.canvas.setPointerCapture(event.pointerId);this.lastPinch=distance();});
    this.canvas.addEventListener('pointermove',event=>{const previous=this.pointers.get(event.pointerId);if(previous){this.pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});if(this.pointers.size===2){const d=distance();if(this.lastPinch)this.zoom=clamp(this.zoom*d/this.lastPinch,.85,1.9);this.lastPinch=d;}else{const scale=180/this.canvas.clientWidth/this.zoom;this.lon=wrapLongitude(this.lon-(event.clientX-previous.x)*scale);this.lat=clamp(this.lat+(event.clientY-previous.y)*scale,-80,80);}this.draw();}this.inspect(event);});
    const release=event=>{this.pointers.delete(event.pointerId);this.lastPinch=0;};this.canvas.addEventListener('pointerup',release);this.canvas.addEventListener('pointercancel',release);
    this.canvas.addEventListener('pointerleave',()=>{if(!this.pointers.size)this.probe.textContent=t('Arrossega per girar · roda o pessiga per ampliar');});
    this.canvas.addEventListener('wheel',event=>{event.preventDefault();this.zoom=clamp(this.zoom*Math.exp(-event.deltaY*.001),.85,1.9);this.draw();},{passive:false});
    this.canvas.addEventListener('keydown',event=>{let handled=true;if(event.key==='ArrowLeft')this.lon-=8;else if(event.key==='ArrowRight')this.lon+=8;else if(event.key==='ArrowUp')this.lat=clamp(this.lat+8,-80,80);else if(event.key==='ArrowDown')this.lat=clamp(this.lat-8,-80,80);else if(event.key==='+'||event.key==='=')this.zoom=clamp(this.zoom+.1,.85,1.9);else if(event.key==='-')this.zoom=clamp(this.zoom-.1,.85,1.9);else if(event.key==='Home'){this.lon=this.startLon;this.lat=this.startLat;this.zoom=1;}else handled=false;if(handled){event.preventDefault();this.setAuto(false);this.draw();}});
  }
}

async function initialise(){
  initialiseLanguage();
  try{
    [metadata,profiles,coastlines]=await Promise.all([fetchJSON('data/metadata.json'),fetchJSON('data/profiles.json'),fetchJSON('data/coastlines.json')]);
    if(profiles.latitude.length!==721)throw new Error(t('La longitud del perfil latitudinal no és l’esperada.'));
    $$('.colour-bar').forEach(bar=>bar.style.background=`linear-gradient(to right,${palettes[bar.dataset.palette].join(',')})`);
    $('#stat-imbalance').innerHTML=`${signed(metadata.summary.global_net_radiation_wm2,3)} <small>W m⁻²</small>`;
    $('#stat-transport').innerHTML=`${numberLabel(Math.max(...profiles.total_transport),2)} <small>PW</small>`;
    const i26=profiles.latitude.indexOf(26);$('#stat-ocean').innerHTML=`${numberLabel(profiles.ocean_transport[i26],2)} <small>PW</small>`;
    makeChart($('#radiation-chart'));makeChart($('#transport-chart'),true);
    let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{makeChart($('#radiation-chart'));makeChart($('#transport-chart'),true);},150);});
    const globes=[];
    const seasons=$$('.season-view').map(root=>new SeasonalMap(root));
    const tasks=seasons.map(view=>view.setMonth(0));
    $$('.globe-view').forEach(root=>tasks.push(getField(root.dataset.field,'mean').then(grid=>{const globe=new Globe(root,grid);globes.push(globe);return globe;}).catch(error=>{$('.globe-status',root).textContent=t('No s’ha pogut carregar el globus. Actualitza la pàgina per reintentar-ho.');console.error(error);}))); 
    await Promise.allSettled(tasks);
    window.energyBudget={ready:true,seasons,globes};
    refreshLanguageViews();
  }catch(error){console.error(error);const message=location.protocol==='file:'?t('Obre preview.html o inicia el servidor local inclòs per carregar les dades.'):t('No s’han pogut carregar les dades. Actualitza la pàgina per reintentar-ho.');$$('.chart-container').forEach(el=>{el.innerHTML=`<p class="error-message">${message}</p>`;el.setAttribute('aria-busy','false');});$$('.map-status,.globe-status').forEach(el=>el.textContent=message);}
}
initialise();
