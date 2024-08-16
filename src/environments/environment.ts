export const environment = {
  production: true,
  apiUrl: '', //http://10.0.12.10:8080/REAL_GIS_DESJava/rest
  project: "Zipaquirá",
  login: false,
  version: "3.3", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "2c197b748b1646558102e32eef4e4666",
  mapIdPot: "ab41fdd5f9184f3fa251c49b456c287f", 
  mapIdfact: "a82bb4fb3c6f455e8893cbba05f4dc5b",
  apiKeyArcGIS: null,
  imagesDate: "Diciembre 2023", // use this format: 01 enero 1990
  dashboardUrl:"https://gisrealidad5.com/portal/apps/dashboards/a82bb4fb3c6f455e8893cbba05f4dc5b",
  documentationUrl:"https://drive.google.com/file/d/1a1nHHbRTxpW2emJ2EqGXbiKfciuRICR7/view?usp=sharing",
  modules: {
    view360: false,
    baseMapGallery: false,
    layerList: false,
    search: false,
    searchCatastral: true,
    searchAvanzada: false,
    select: false,
    measurement: false,
    tableAttribute: false, // widget en planeación
    addLayer: false,
    overviewMap: false,
    print: false,
    dashboard: false,
    editor: false,
    mapPot: false,
    allowdownload: false,
    sideNav: false,
    leyenda: false
  }
};
