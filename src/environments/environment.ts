export const environment = {
  production: true,
  apiUrl: "https://www.realidad5.com/realgisriohachamain/rest", // Riohacha prod: https://www.realidad5.com/realgisriohachamain/rest des: http://10.0.12.10:8080/REAL_GIS_DESJava/rest
  project: "Banistmo",
  login: false,
  version: "4.0.1", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "1919eb9d42b449a393250522d92436e5", //Riohacha des : 87272f6174924f84bfb3055f91edf353 prod: e63bf18a40c948dc8a49ab7cd6d4641e  
  apiKeyArcGIS: null,
  formId: '5', //prod : '5', des: '41'
  residencialFormId: '3', //prod:3  des: 40
  noResidencialFormId: '4', // prod:4 des: 39
  imagesDate: "Septiembre 2022", // use this format: 01 enero 1990
  dashboardUrl:"https://gisrealidad5.com/portal/apps/dashboards/28c8f754999b4161b720af32ff1fc78e",
  dashboardUrlConsulta : "https://gisrealidad5.com/portal/apps/dashboards/5bce38b7be88488b990e9a3ee83d9b18",
  documentationUrl:"https://gisrealidad5.com/portal/sharing/rest/content/items/50e49ad2f1b148cb95ec708cf6495af7/data",
  resultsUrl : "https://gisrealidad5.com/portal/sharing/rest/content/items/682d5442a1e44ab8a7402ceb57d20827/data",
  bdUrl: "https://drive.google.com/uc?export=download&id=1_EppedFvG7BgQ7y1GKB9SKTmeN2cvA17",
  modules: {
    view360: false,
    baseMapGallery: true,
    layerList: true,
    search: true,
    searchCatastral: false,
    searchNic: true,
    select: true,
    measurement: true,
    tableAttribute: false,
    addLayer: true,
    overviewMap: true,
    print: true,
    dashboard: true,
    mapPot: false,
    observatory: false,
    lifeQuality: false
  }
};
