export const environment = {
  production: true,
  apiUrl: "", //http://10.0.12.10:8080/REAL_GIS_DESJava/rest
  project: "Zipaquirá",
  login: false,
  version: "3.3", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "fdd468658bd04e48bc6e17f5015e3046",
  mapIdPot: "ab41fdd5f9184f3fa251c49b456c287f", 
  mapIdfact: "45d10a51b7854b1aa56c7ee72abb9d15",
  apiKeyArcGIS: null,
  imagesDate: "Diciembre 2023", // use this format: 01 enero 1990
  dashboardUrl:"",
  documentationUrl:"https://drive.google.com/file/d/1a1nHHbRTxpW2emJ2EqGXbiKfciuRICR7/view?usp=sharing",
  modules: {
    view360: true,
    baseMapGallery: true,
    layerList: true,
    search: true,
    searchCatastral: true,
    select: true,
    measurement: true,
    tableAttribute: false, // widget en planeación
    addLayer: true,
    overviewMap: true,
    print: true,
    dashboard: false,
    editor: false,
    mapPot: true
  }
};
