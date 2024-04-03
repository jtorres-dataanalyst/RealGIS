export const environment = {
  production: true,
  apiUrl: "https://www.realidad5.com/REAL_GIS_DES/rest",//Riohacha desarrollo:localhost:8080/REAL_GIS_DES/rest  // Riohacha prod: https://www.realidad5.com/realgisriohachamain/rest des: http://10.0.12.10:8080/REAL_GIS_DESJava/rest
  project: "Ecopetrol",
  login: true,
  version: "3.3.1", //Migrated to angular v15
  portalUrl: "https://gisrealidad5.com/portal/",
  mapId: "d52dc5d1695b4e1f9c630c6be49c95d5", //Riohacha des : 87272f6174924f84bfb3055f91edf353 prod: e63bf18a40c948dc8a49ab7cd6d4641e  
  apiKeyArcGIS: null,
  //formId: '42', //prod : '5', des: '41'
  formId: '42', // Initialize formId with a default value
  cambiarFormId(event: any) {
    const selectedValue = event.value;
    if (selectedValue === '42') {
      this.formId = '42'; // Inventario de Bienes y Geovisor
    } else if (selectedValue === '43') {
      this.formId = '43'; // Gestión financiera de los bienes
    } else if (selectedValue === '44') {
      this.formId = '44'; // Otra opción
    } else if (selectedValue === '45') {
      this.formId = '45'; // Otra opción
    }},
  residencialFormId: '40', //prod:3  des: 40
  noResidencialFormId: '39', // prod:4 des: 39
  imagesDate: "Septiembre 2022", // use this format: 01 enero 1990
  dashboardUrl:"https://gisrealidad5.com/portal/apps/dashboards/c28f0d6e7dd74d1b8a601d0524a631e6",
  dashboardUrlConsulta : "https://gisrealidad5.com/portal/apps/dashboards/5bce38b7be88488b990e9a3ee83d9b18",
  documentationUrl:"https://gisrealidad5.com/portal/sharing/rest/content/items/50e49ad2f1b148cb95ec708cf6495af7/data",
  resultsUrl : "https://gisrealidad5.com/portal/sharing/rest/content/items/682d5442a1e44ab8a7402ceb57d20827/data",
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
