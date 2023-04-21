export const environment = {
  production: true,
  apiUrl: "http://10.0.12.10:8080/REAL_GIS_DESJava/rest", // Riohacha prod: https://www.realidad5.com/realgisriohachamain/rest des: http://10.0.12.10:8080/REAL_GIS_DESJava/rest
  project: "Riohacha",
  login: true,
  version: "3.3.1", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "87272f6174924f84bfb3055f91edf353 ", //Riohacha des : 87272f6174924f84bfb3055f91edf353 prod: e63bf18a40c948dc8a49ab7cd6d4641e  
  apiKeyArcGIS: null,
  formId: '41', //prod : '5', des: '41'
  residencialFormId: '40', //prod:  des: 40
  noResidencialFormId: '39', // prod: des: 39
  imagesDate: "Septiembre 2022", // use this format: 01 enero 1990
  dashboardUrl:"https://gisrealidad5.com/portal/apps/dashboards/61d7a67b96474fc09a40c89ca284bf7d",
  documentationUrl:"https://drive.google63bf18a40c948dc8a49ab7cd6d4641ee.com/file/d/1a1nHHbRTxpW2emJ2EqGXbiKfciuRICR7/view?usp=sharing",
  modules: {
    view360: true,
    baseMapGallery: true,
    layerList: true,
    search: true,
    searchCatastral: false,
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
