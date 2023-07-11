export const environment = {
  production: true,
  apiUrl: "http://10.0.12.10:8080/REAL_GIS_DESJava/rest",
  project: "Desarrollo",
  login: false,
  version: "3.3", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "981122660a3142cbb41622cbd960b9ad", //Barranca_desarrollo
  apiKeyArcGIS: null,
  imagesDate: "01 enero 1990", // use this format: 01 enero 1990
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
    mapPot: false,
    observatory: false,
    lifeQuality: false
  }
};
