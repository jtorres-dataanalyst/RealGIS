export const environment = {
  production: true,
  apiUrl: "",
  project: "Ibagué",
  login: false,
  version: "3.3", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "7e98b91c45024fe29736914e243abc77", // Ibague mapa base
  mapIdPot: "3824d4d28fbc4029a8cd7bc2544ff3cd",
  apiKeyArcGIS: null,
  imagesDate: "Agosto de 2021", // use this format: 01 enero 1990
  dashboardUrl:"https://gisrealidad5.com/portal/apps/dashboards/61d7a67b96474fc09a40c89ca284bf7d",
  documentationUrl:"https://drive.google.com/file/d/1a1nHHbRTxpW2emJ2EqGXbiKfciuRICR7/view?usp=sharing",
  modules: {
    view360: false,
    baseMapGallery: true,
    layerList: true,
    search: true,
    searchCatastral: true,
    select: true,
    measurement: true,
    tableAttribute: false,
    addLayer: true,
    overviewMap: true,
    print: true,
    dashboard: false,
    editor: false,
    mapPot: false,
    observatory: false,
    lifeQuality: false
  }
};
