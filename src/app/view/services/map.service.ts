import { Injectable } from '@angular/core';
import { ActiveService } from './active.service';
import Graphic from '@arcgis/core/Graphic';
import Collection from '@arcgis/core/core/Collection';
import Point from '@arcgis/core/geometry/Point';
import SimpleRenderer from '@arcgis/core/renderers/SimpleRenderer';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer';
import MapView from '@arcgis/core/views/MapView';
import GroupLayer from '@arcgis/core/layers/GroupLayer';
import * as reactiveUtils from "@arcgis/core/core/reactiveUtils";
import Circle from "@arcgis/core/geometry/Circle";
import { MatSnackBar } from "@angular/material/snack-bar";
import { environment } from 'src/environments/environment';
import UniqueValueRenderer from '@arcgis/core/renderers/UniqueValueRenderer';
import WebStyleSymbol from '@arcgis/core/symbols/WebStyleSymbol';
import { MapSymbolos } from './mapSymbols';



@Injectable({
  providedIn: 'root',
})
export class MapService {
  projectEnvironment = environment;
  currentCategory: string = '';
  currentLayer: string = '';
  currentForm: string = '';
  currentFormId: string = '';  // este es el id del formulario
  //depende de cuantos recorridos existan- Para CCH se tienen 2 recorridos
  markersLayer: any;
  markersLayerView: any;
  markersLayer2: any;
  markersLayerView2: any;
  //depende de cuantos recorridos existan
  markersSource = new Collection();
  mapView: MapView;
  highlight: any;
  tourId: number = 0;
  views: any;
  layers: any;
  lastHlookAt: number;
  newScene: boolean = false;
  showPano: boolean = false;
  currentScene: any;
  currentSceneCoordinates: [number, number];

  constructor(
    private activeService: ActiveService,
    private _snackBar: MatSnackBar,
    private mapSymbols: MapSymbolos,
  ) { }

  setViewMap(map) {
    this.mapView = map;
  }

  getViewMap() {
    return this.mapView;
  }

  activeScene(krpano) {
    let setActiveMarker = () => {
      this.currentScene = krpano.get('scene[get(xml.scene)].name');
      let query = this.layers[this.tourId].createQuery();
      query.where = `scene ='${this.currentScene}'`;
      this.layers[this.tourId].queryFeatures(query)
        .then(function (response) {
          if (response) {
            this.newScene = true;
            this.currentSceneCoordinates = [response.features[0].attributes.longitud, response.features[0].attributes.latitud]
            let activeMarker = response.features[0].geometry;

            this.getHorizontalDirection(krpano, activeMarker);

            this.mapView.goTo(activeMarker); // aca se pasa la geometria del punto --DS
            this.mapView.zoom = 19;
          }
        }.bind(this)
        );
    };
    krpano.set('events.onnewscene', setActiveMarker);
  }

  drawMarker(feature, hlookat) {
    this.mapView.graphics.removeAll()
    let url = this.projectEnvironment.public ? 'assets/img/SVG/RealGISicon_compass_cch.svg' : 'assets/img/SVG/RealGISicon_compass.svg'
    const symbol = {
      type: "picture-marker",
      url: url,
      width: 32,
      height: 32,
      angle: hlookat
    };

    let directionGraphic = new Graphic({
      geometry: feature,
      //@ts-ignore
      symbol: symbol,
    });

    this.mapView.graphics.add(directionGraphic);
    this.newScene = false;
    this.lastHlookAt = hlookat;
  }

  getHorizontalDirection(krpano, feature) {

    let viewChange = () => {

      // this line is mandatory to get values between 0 and 360 --DS
      krpano.call("adjusthlookat(180)");

      let hlookat: number = krpano.get('view.hlookat');
      if (hlookat !== this.lastHlookAt || this.newScene) {
        this.drawMarker(feature, hlookat);

      }
    };

    krpano.set('events.onviewchange', viewChange)
  }

  addMarkersLayer(krpano) {
    const groups = this.mapView.layerViews as any; //retorna los grupos dentro del mapa
    let group;


    //busca el grupo del HotSpot
    groups.items.map(item => {
      item.layer.visible = false;
      if (item.layer.title.includes("HotSpot")) {
        item.layer.visible = true;
        group = item;
      }
    })

    this.views = group.layerViews.items
    this.layers = this.views.map(view => view.layer);
    this.layers.map(layer => layer.outFields = ["*"])
    this.views[this.tourId].visible = true;
    this.activeScene(krpano);

    //this is simbology based on zoom level --DS
    this.layers.map(layer => {
      reactiveUtils.when(() => this.mapView.stationary === true, () => {
        let radius: number;

        if (this.mapView.zoom > 19) {
          radius = (this.mapView.zoom - 10);
        } else {
          radius = 5;
        }
        layer.renderer.symbol.size = radius;
      });
    });

    this.mapView.on(
      'click',
      function (event) {
        const opts = {
          include: this.layers[this.tourId],
        };
        this.mapView.hitTest(event, opts).then((response) => {
          if (response.results.length) {
            if (!this.showPano) { this.showPano = true; }
            const graphic = response.results[0].graphic;
            let sceneXml = graphic.attributes.xml_origen;
            let sceneName = graphic.attributes.scene;
            krpano.call(
              `loadpanoscene(xml${this.tourId}/${sceneXml},${sceneName}, null, MERGE, NOBLEND);`
            );
          }
        });
      }.bind(this)
    );
  }

  removeMarkers() {
    this.views.map((view: { visible: boolean; }) => view.visible = false)
    this.newScene = false
    this.mapView.graphics.removeAll();
    this.showPano = false;
  }

  addActives() {

    if (this.currentFormId != "") {

      let activeSymbol = {
        type: 'simple-marker',
        color: 'yellow',
        size: 12,
        style: 'triangle',
        outline: {
          color: 'black',
          width: 0.4,
        },
      };

      var filter = {
        formulario_id: this.currentFormId,
      };

      let activesSource = new Collection();
      activesSource.removeAll();
      this.activeService.getActivesFilter(filter).subscribe((data: {}) => {
        Object.entries(data["SDTFormularioCapturaFiltro"]).forEach(
          ([key, value]) => {
            let marker = new Graphic({
              geometry: new Point({
                latitude: value["formulario_captura_latitud"],
                longitude: value["formulario_captura_longitud"],
              })
            });
            activesSource.add(marker);
          }
        );
        let activesLayer = new FeatureLayer({
          source: activesSource,
          objectIdField: 'ObjectID',
          geometryType: 'point',

          renderer: new SimpleRenderer({
            symbol: activeSymbol,
          }),
          popupEnabled: false,
          visible: true,
          title: 'Activos',
        });
        this.mapView.map.layers.find(function (layer) {
          if (layer.title === 'Activos') {
            this.mapView.map.remove(layer);
          }
          return true
        }.bind(this));
        this.mapView.map.add(activesLayer);
      });
    }
  }

  setCurrentCategory(category) {
    this.currentCategory = category;
  }

  setCurrentLayer(layer) {
    this.currentLayer = layer;
  }

  setCurrentForm(form) {
    this.currentForm = form;
  }

  setCurrentFormId(formId) {
    this.currentFormId = formId;
  }

  getCurrentCategory() {
    return this.currentCategory;
  }

  getCurrentLayer() {
    return this.currentLayer;
  }

  getCurrentForm() {
    return this.currentForm;
  }

  getCurrentFormId() {
    return this.currentFormId;
  }

  changeMarkers(tourId: number, krpano) {
    this.tourId = tourId;

    this.views.map((_view: any, index: number) => {
      index == tourId ? this.views[index].visible = true : this.views[index].visible = false
    });
    //this will set the variable on the krpano object
    krpano.set("tourId", this.tourId);

    this.getNearestScene(this.currentSceneCoordinates, krpano)
  }

  getNearestScene(currentSceneCoordinates: [number, number], krpano) {
    if (!currentSceneCoordinates) {
      return
    }

    let circle = new Circle({
      //@ts-ignore
      center: [currentSceneCoordinates[0], currentSceneCoordinates[1]],
      radius: 50,
      radiusUnit: "meters"
    });

    // let tourId = this.tourId === 0 ? 1 : 0
    this.layers[this.tourId].queryFeatures({
      geometry: circle,
      outFields: ['*'],
    }).then((result) => {
      let distances = []

      if (result.features.length !== 0) {
        result.features.forEach(element => {
          //OJO esta no es la distancia real, estoy usando una funcion de coordenadas planas en geograficas DS
          //esta distancia no es real pero es equivalente
          let distance = Math.sqrt(Math.pow((currentSceneCoordinates[0] - element.attributes.longitud), 2) + Math.pow((currentSceneCoordinates[1] - element.attributes.latitud), 2))
          distances.push(distance)
        });
        let min = Math.min(...distances)
        let index = distances.indexOf(min)
        let nearest = result.features[index].attributes

        //this will call the nearest scene
        krpano.call(
          `loadpanoscene(xml${this.tourId}/${nearest.xml_origen},${nearest.scene}, null, MERGE, NOBLEND);`
        );

      } else {
        //Agregar snackbar 
        this._snackBar.open("No hay escena cercana para la fecha seleccionada", "cerrar", {
          duration: 2000,
          horizontalPosition: "center",
          verticalPosition: "top",
          panelClass: 'custom-panel'
        });
      }
    })
  }

  addTestSymbologyLayer() {                                                                 //Funcion de simbolizion de una capa
    const symbolsData = this.mapSymbols.elements()                                        // contenedor de diccionario de simbologia 
    const rurales = symbolsData.rurales
    const industriales = symbolsData.industriales
    const construccion = symbolsData.construccion
    const distribucion = symbolsData.distribucion
    const tiendas = symbolsData.tiendas
    const transporte = symbolsData.transporte
    const hoteleria = symbolsData.hoteleria
    const comunicaciones = symbolsData.comunicaciones
    const financieras = symbolsData.financieras
    const servicioTecnico = symbolsData.servicioTecnico
    const talleres = symbolsData.talleres
    const estatales = symbolsData.estatales
    const comidas = symbolsData.comidas
    const educacion = symbolsData.educacion
    const salud = symbolsData.salud
    const culturales = symbolsData.culturales
    const serviciosGenerales = symbolsData.serviciosGenerales
    const popUpFields = symbolsData.popUpFields
    const demandaPopUpFileds = symbolsData.demandaPopUpFileds
    const todos = {}

    Object.assign(todos, industriales, construccion, distribucion, transporte, hoteleria, comunicaciones, servicioTecnico, educacion, salud, culturales, financieras, estatales, comidas, serviciosGenerales, tiendas, distribucion, rurales)
    let labels = [];
    
    let uniqueRenderer = new UniqueValueRenderer({
      field: 'oferta_ciiu_1',
      legendOptions : {
        title:'Actividad económica'
      }
    });

    let ciius = [];

    function generateSymbology(ciiu, labels) {                                           //funcion de asiganción de simbolos
      ciiu = ciiu.toString();

      let generateIcons = (ciiu, iconName) => {                 

        let icon = new WebStyleSymbol({
          name: iconName,
          styleName: 'Esri2DPointSymbolsStyle',
        });

        icon.fetchCIMSymbol().then((actualSymbol) => {

          if (!todos[ciiu]) {
            return
          }
          actualSymbol.data.symbol.symbolLayers[0]['markerGraphics'][0].symbol.symbolLayers[1].color = todos[ciiu][1];     //Asignación de nuevos colores
        })

        let labelciiu = ciiu + ": " + labels
        uniqueRenderer.addUniqueValueInfo({ value: ciiu, symbol: icon, label: labelciiu });
      };

      if (Object.keys(rurales).includes(ciiu)) {                                                                                              // llamado de los iconos web para luego convertirlos 
        generateIcons(ciiu, 'vineyard');
      } else if (Object.keys(industriales).includes(ciiu)) {
        generateIcons(ciiu, 'industrial-complex');
      } else if (Object.keys(distribucion).includes(ciiu)) {
        generateIcons(ciiu, 'grocery-store');
      } else if (Object.keys(culturales).includes(ciiu)) {
        generateIcons(ciiu, 'theatre');
      } else if (Object.keys(educacion).includes(ciiu)) {
        generateIcons(ciiu, 'university');
      } else if (Object.keys(transporte).includes(ciiu)) {
        generateIcons(ciiu, 'subway-station');
      } else if (Object.keys(hoteleria).includes(ciiu)) {
        generateIcons(ciiu, 'hotel');
      } else if (Object.keys(tiendas).includes(ciiu)) {
        generateIcons(ciiu, 'restaurant');
      } else if (Object.keys(financieras).includes(ciiu)) {
        generateIcons(ciiu, 'atm');
      } else if (Object.keys(estatales).includes(ciiu)) {
        generateIcons(ciiu, 'embassi');
      } else if (Object.keys(salud).includes(ciiu)) {
        generateIcons(ciiu, 'hospital');
      } else if (Object.keys(distribucion).includes(ciiu)) {
        generateIcons(ciiu, 'shopping-center');
      } else if (Object.keys(construccion).includes(ciiu)) {
        generateIcons(ciiu, 'radio-tower');
      } else if (Object.keys(comunicaciones).includes(ciiu)) {
        generateIcons(ciiu, 'live-music-venue');
      } else if (Object.keys(servicioTecnico).includes(ciiu)) {
        generateIcons(ciiu, 'place-of-worship')
      } else if (Object.keys(comidas).includes(ciiu)) {
        generateIcons(ciiu, 'restaurant')
      } else if (Object.keys(serviciosGenerales).includes(ciiu)) {
        generateIcons(ciiu, 'flag')
      } else if (Object.keys(talleres).includes(ciiu)) {
        generateIcons(ciiu, 'car-rental')
      }
    }

    const popupSingles = {
      title: "Empresa:  {oferta_razon_social}",
      content: [{
        type: "fields", // FieldsContentElement
        fieldInfos: popUpFields
      },]
    }
    const popUpDemanda = {
      title: "Intereses:  {intereses}",
      content: [
    {
      type: "fields", // FieldsContentElement
      fieldInfos: demandaPopUpFileds
    },]
  }
    let ofertaFeatureLayer = new FeatureLayer({                                                                                                   //Llamado del feature 
      url: 'https://gisrealidad5.com/server/rest/services/oferta_CCH_esquemaPublic/MapServer/0',
      popupTemplate: popupSingles
    });
    let testFeatureDemandaLayer = new FeatureLayer({
      url:'https://gisrealidad5.com/server/rest/services/Hosted/DemandaR/FeatureServer/0',
      popupTemplate: popUpDemanda
    })
    testFeatureDemandaLayer.renderer = {
      type: "simple",  // autocasts as new SimpleRenderer()
      //@ts-ignore 
      symbol: {
        type: "simple-marker",  // autocasts as new SimpleMarkerSymbol()
        size: 6,
        color: [255, 201, 8, 0.45],
        outline: {  // autocasts as new SimpleLineSymbol()
          width: 0.5,
          color: [198, 224, 4, 0.8]
        }
      }
    };
    const demographicGroupLayer = new GroupLayer({
      title: "Entidades",
      visible: true,
      //visibilityMode: "exclusive",
      layers: [testFeatureDemandaLayer,ofertaFeatureLayer],
      opacity: 0.75
    });


    

    let query = ofertaFeatureLayer.createQuery();                                                                                                                       //Cursor para recorrer los atributos de la capa 
    query.where = 'oferta_ciiu_1 is not null';
    query.outFields = ['oferta_ciiu1_des', 'oferta_ciiu_1'];

    ofertaFeatureLayer.queryFeatures(query).then((response) => {
      for (let i = 0; i < response.features.length; i++) {

        let leyend = response.features[i].attributes.oferta_ciiu1_des;
        let ciiu = response.features[i].attributes.oferta_ciiu_1;

        if (!labels.includes(leyend)) {
          labels.push(leyend);
        }
        if (!ciius.includes(ciiu.toString())) {
          ciius.push(ciiu.toString());                                                                                                           //preparación de los datos a asignar
        }

      }

      for (let i = 0; i < ciius.length; i++) {
        generateSymbology(ciius[i], labels[i]);                                                                                                 // envio de los datos a la fucnion de simbolización 
      }

      ofertaFeatureLayer.renderer = uniqueRenderer;
     // testFeatureDemandaLayer.renderer = {
      
                                                                                                     // Asignación del renderizador al Feature
      //@ts-ignore                                                                                           // Asignación del renderizador al Feature
      testFeatureDemandaLayer.featureReduction={
        type:"cluster",
       //@ts-ignore    
        clusterMaxSize:'100px',
        //@ts-ignore    
        clusterMinSize:'100px',
        
        //@ts-ignore
          popupTemplate: {
            title:"Muestra de demanda",
            content: [{
              type: "text", 
              //@ts-ignore
            text: "Este clúster representa a {cluster_count} entidades."
          },{
            type: "expression",
            //@ts-ignore
            expressionInfo: {
              expression: `
              Expects($aggregatedFeatures,"oferta_c_1")
              var tamaños = GroupBy($aggregatedFeatures,
              [
                  {name:"type", expression:'oferta_c_1'},
                  ],
                  [{name:'num_features', expression:'1', statistic:'COUNT'}
                      ]
                  );
              var clases = {}
              var fields = []
              var ordenado = OrderBy(tamaños, 'num_features DESC');
              for (var i in ordenado){
                  if (i.type == Null){
                      clases['NULL']=i.num_features;
                      push(fields,'NULL');
                  }else{
                  clases[text(i.type)]=i.num_features;
                  push(fields,i.type);
                  }
                  
                  
              }
              return {
                  type: 'media',
                  // title : 'The title for all media in the element,
                  // description : '',
                  attributes : clases,  // replace this dictionary with your own key-value pairs,
                  mediaInfos: [{
                      type : 'columnchart', //linechart | barchart | piechart | columnchart
                     // title : 'Actividades comerciales Demandadas',
                      color: 'blue',
                      // caption : '',
                      altText : '', //altText will be read by screen readers
                      value : {
                        fields: fields,  // choose what attributes to use in the chart
                        //normalizeField : '',  // the name of the attribute to normalize by or value 
                      }	  
                    }]
                }
              `,
              title: "Histograma"
            }
          },

          ]
          },
      };


      //@ts-ignore
      ofertaFeatureLayer.featureReduction = {

        type: "cluster",

        //  clusterMaxSize: 250,
        clusterMinSize: 20,

        maxScale: 5000,
        // minScale: 0,
        clusterRadius: 50,

        popupTemplate: {
          title: "{oferta_ciiu1_des}",
          content: [{

            type: "text",
            //@ts-ignore
            text: "Este clúster representa a {cluster_count} entidades."
          },
          {
            type: "expression",
            //@ts-ignore
            expressionInfo: {
              expression: `
                Expects($aggregatedFeatures,"oferta_ciiu1_des")
                var tamaños = GroupBy($aggregatedFeatures,
                [
                   {name:"type", expression:'oferta_ciiu1_des'},
                ],
                [
                  {name:'num_features', expression:'1', statistic:'COUNT'}
                ]);
                var clases = {}
                var fields = []
                var ordenado = OrderBy(tamaños, 'num_features DESC');
                for (var i in ordenado){
                    if (i.type == Null){
                        clases['NULL']=i.num_features;
                        push(fields,'NULL');
                    }else{
                      clases[text(i.type)]=i.num_features;
                      push(fields,i.type);
                    }   
                }
                return {
                    type: 'media',
                    // title : 'The title for all media in the element,
                    // description : '',
                    attributes : clases,  // replace this dictionary with your own key-value pairs,
                    mediaInfos: [{
                        type : 'columnchart', //linechart | barchart | piechart | columnchart
                        //title : 'Actividades comerciales',
                        color: 'blue',
                        // caption : '',
                        value : {
                          fields: fields,  // choose what attributes to use in the chart
                          //normalizeField : '',  // the name of the attribute to normalize by or value 
                        }	  
                      }]
                  }
                `,
              title: "Histograma"
            }
          }, {

            type: "text",
            //@ts-ignore
            text: "Para identificar las distribución de las actividades comerciales dentro de  las {cluster_count} entidades agrupadas, ubique el puntero sobre la gráfica de su interés. "
          },
          {
            type: "expression",
            //@ts-ignore
            expressionInfo: {
              expression: `
                expects($aggregatedFeatures,"oferta_tam_empresarial");
                var tamaños = GroupBy($aggregatedFeatures,
                [
                  {name:"type", expression:'oferta_tam_empresarial'},
                ],
                [
                  {name:'num_features', expression:'1', statistic:'COUNT'}
                ]);
                var clases = {}
                var fields = []
                var ordenado = OrderBy(tamaños, 'num_features DESC');
                for (var i in ordenado){
                    if (i.type == ''){
                        clases['NO REGISTRA']=i.num_features;
                        push(fields,'NO REGISTRA');
                    }else{
                      clases[text(i.type)]=i.num_features;
                      push(fields,i.type);
                    }                    
                }
                return {
                    type: 'media',
                    // title : 'The title for all media in the element,
                    // description : '',
                    attributes : clases,  // replace this dictionary with your own key-value pairs,
                    mediaInfos: [{
                        type : 'piechart', //linechart | barchart | piechart | columnchart
                        title : "Tamaño de Empresa",
                        // caption : '',
                        altText : '', //altText will be read by screen readers
                        value : {
                          fields: fields,  // choose what attributes to use in the chart
                          //normalizeField : '',  // the name of the attribute to normalize by or value 
                        }	  
                      }]
                  }
                  
                `,
              title: "Diagrama de torta"

            }
          }, {

            type: "text",
            //@ts-ignore
            text: "Para identificar las distribución de los tamaños de empresa dentro de  las {cluster_count} entidades agrupadas, ubique el puntero sobre la gráfica de su interés.",
          }],

          fieldInfos: [{
            fieldName: "oferta_ciiu1_des",
            //@ts-ignore
            format: {
              digitSeparator: true,
              places: 0
            }
          }]
        },
      };

    });
    ofertaFeatureLayer.title = "Oferta";
    //this.mapView.map.add(ofertaFeatureLayer);    //   Adición del feature al mapa

   // this.mapView.map.add(testFeatureDemandaLayer,1);
    this.mapView.map.layers.add(demographicGroupLayer);


    reactiveUtils.when(()=> this.mapView.stationary === true, () =>{
  
      let scaleCluster = 6300000/this.mapView.scale+"px"
   
      //@ts-ignore
      testFeatureDemandaLayer.featureReduction={
        type:"cluster",
       //@ts-ignore    
        clusterMaxSize: scaleCluster,
        //@ts-ignore    
        clusterMinSize:scaleCluster,
        popupTemplate: {
          title:"Muestra de demanda",
          content: [{
            type: "text", 
            //@ts-ignore
          text: "Este clúster representa a {cluster_count} entidades."
        },{
          type: "expression",
          //@ts-ignore
          expressionInfo: {
            expression: `
            Expects($aggregatedFeatures,"oferta_c_1")
            var tamaños = GroupBy($aggregatedFeatures,
            [
                {name:"type", expression:'oferta_c_1'},
                ],
                [{name:'num_features', expression:'1', statistic:'COUNT'}
                    ]
                );
            var clases = {}
            var fields = []
            var ordenado = OrderBy(tamaños, 'num_features DESC');
            for (var i in ordenado){
                if (i.type == Null){
                    clases['NULL']=i.num_features;
                    push(fields,'NULL');
                }else{
                clases[text(i.type)]=i.num_features;
                push(fields,i.type);
                }
                
                
            }
            return {
                type: 'media',
                // title : 'The title for all media in the element,
                // description : '',
                attributes : clases,  // replace this dictionary with your own key-value pairs,
                mediaInfos: [{
                    type : 'columnchart', //linechart | barchart | piechart | columnchart
                   // title : 'Actividades comerciales Demandadas',
                    color: 'blue',
                    // caption : '',
                    altText : '', //altText will be read by screen readers
                    value : {
                      fields: fields,  // choose what attributes to use in the chart
                      //normalizeField : '',  // the name of the attribute to normalize by or value 
                    }	  
                  }]
              }
            `,
            title: "Histograma"
          }
        },

        ]
        }
      }
      return this.mapView.scale})

  }
}
