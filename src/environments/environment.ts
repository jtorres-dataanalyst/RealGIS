export const environment = {
  production: true,
  apiUrl: "", //http://10.0.12.10:8080/REAL_GIS_DESJava/rest
  project: "Cajicá",
  login: false,
  version: "3.3", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "ab0f8f4af1f64626a4c62b36947f22c7", // cajica privado
  apiKeyArcGIS: null,
  imagesDate: "", // use this format: 01 enero 1990
  dashboardUrl:"",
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
