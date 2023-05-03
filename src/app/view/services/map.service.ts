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
  demandaClusterSize: any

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

  addLayers() {                                                                 //Funcion de simbolizion de una capa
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
    const popUpFields = symbolsData.ofertaPopUpFields
    const demandaPopUpFileds = symbolsData.demandaPopUpFileds
    const todos = {}

    Object.assign(todos, industriales, construccion, distribucion, transporte, hoteleria, comunicaciones, servicioTecnico, educacion, salud, culturales, financieras, estatales, comidas, serviciosGenerales, tiendas, distribucion, rurales)
    let labels = [];

    let uniqueRenderer = new UniqueValueRenderer({
      field: 'oferta_ciiu_1',
      legendOptions: {
        title: 'Actividad económica'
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

    const popUpSinglesOferta = {
      title: "Empresa:  {oferta_razon_social}",
      content: [{
        type: "fields", // FieldsContentElement
        fieldInfos: popUpFields
      },]
    }

    const popUpDemanda = {
      title: "Interes:  {descripcion_ciiu}",
      content: [
        {
          type: "fields", // FieldsContentElement
          fieldInfos: demandaPopUpFileds
        },]


    }

    const ofertaFeatureLayer = new FeatureLayer({                                                                                                   //Llamado del feature 
      url: 'https://gisrealidad5.com/server/rest/services/oferta/MapServer/3',
      popupTemplate: popUpSinglesOferta
    });
    const demandaFeatureLayer = new FeatureLayer({
      url: 'https://gisrealidad5.com/server/rest/services/demanda_cch/MapServer/0',
      popupTemplate: popUpDemanda
    })

    // demandaFeatureLayer.renderer = {
    //   type: "simple",  // autocasts as new SimpleRenderer()
    //   //@ts-ignore 
    //   symbol: {
    //     type: "simple-marker",  // autocasts as new SimpleMarkerSymbol()
    //     size: 6,
    //     color: [255, 0, 8, 0.45],
    //     outline: {  // autocasts as new SimpleLineSymbol()
    //       width: 0.5,
    //       color: [198, 224, 4, 0.8]
    //     }
    //   }
    // };

    const ofertaDemandaGroupLayer = new GroupLayer({
      title: "Oferta y Demanda",
      visible: true,
      //visibilityMode: "exclusive",
      layers: [demandaFeatureLayer, ofertaFeatureLayer],
      opacity: 0.75
    });

    let query = ofertaFeatureLayer.createQuery();                                                                                                                       //Cursor para recorrer los atributos de la capa 
    query.where = 'oferta_ciiu_1 is not null';
    query.outFields = ['oferta_ciiu1_des', 'oferta_ciiu_1'];

    ofertaFeatureLayer.queryFeatures(query).then((response) => {
      const labels = [];
      const ciius = [];

      response.features.forEach((feature) => {
        const legend = feature.attributes.oferta_ciiu1_des;
        const ciiu = feature.attributes.oferta_ciiu_1;

        if (!labels.includes(legend)) {
          labels.push(legend);
        }
        if (!ciius.includes(ciiu.toString())) {
          ciius.push(ciiu.toString());
        }
      });

      for (let i = 0; i < ciius.length; i++) {
        generateSymbology(ciius[i], labels[i]);                                                                                                 // envio de los datos a la fucnion de simbolización 
      }

      ofertaFeatureLayer.renderer = uniqueRenderer;

      //@ts-ignore
      ofertaFeatureLayer.featureReduction = {

        type: "cluster",
        clusterMinSize: 20,
        maxScale: 5000,
        clusterRadius: 50,

        popupTemplate: {
          title: "{oferta_ciiu1_des}",
          content: [{
            type: "text",
            //@ts-ignore
            text: "Este clúster representa a {cluster_count} entidades. A continuación se muestra el top 5 de bienes y servicios ofertados dentro del área de interés"
          },
          {
            type: "expression",
            //@ts-ignore
            expressionInfo: {
              expression:
                `
                Expects($aggregatedFeatures,"oferta_ciiu1_des");

                var recuento_oferta = GroupBy($aggregatedFeatures,
                [
                   {name:"ciiu", expression:'oferta_ciiu1_des'},
                ],
                [
                  {name:'recuento', expression:'1', statistic:'COUNT'}
                ]);

                var top_5 = Top(OrderBy(recuento_oferta, 'recuento DESC'), 5);
                var list = "<ol>";
                
                for (var group in top_5){
                  list +=  \`<li>\${group.ciiu}(\${Text(group.recuento, "#,###")})</li>\`
                };

                list += "</ol>";
               
                return {
                  type: "text",
                  text: list
                };
                `,
            }
          },
          {
            type: "text",
            //@ts-ignore
            text: "Para identificar la información presente dentro de  las {cluster_count} entidades agrupadas, ubique el puntero sobre la gráfica de su interés.",
          },
          {
            type: "expression",
            //@ts-ignore
            expressionInfo: {
              expression:
                `
                Expects($aggregatedFeatures,"oferta_ciiu1_des");

                var recuento_oferta = GroupBy($aggregatedFeatures,
                [
                   {name:"ciiu", expression:'oferta_ciiu1_des'},
                ],
                [
                  {name:'recuento', expression:'1', statistic:'COUNT'}
                ]);

                var chart_values = {};
                var chart_names = [];

                var ordenado = OrderBy(recuento_oferta, 'recuento DESC');

                for (var i in ordenado){
                    if (i.ciiu == Null){
                      chart_values['NULL'] = i.recuento;
                        push(chart_names,'NULL');
                    }else{
                      chart_values[text(i.ciiu)] = i.recuento;
                      push(chart_names,i.ciiu);
                    }   
                };

                return {
                    type: 'media',
                    title : 'Bienes y servicios ofertados',
                    description : 'Recuento de bienes y servicios ofertados',
                    attributes : chart_values,
                    mediaInfos: [{
                        type : 'columnchart',
                        value : {
                          fields: chart_names,  
                        }	  
                      }]
                  };
                `,
            }
          },
          {
            type: "expression",
            //@ts-ignore
            expressionInfo: {
              expression:
                `
                Expects($aggregatedFeatures,"oferta_tam_empresarial");

                var recuento_oferta = GroupBy($aggregatedFeatures,
                [
                  {name:"ciiu", expression:'oferta_tam_empresarial'},
                ],
                [
                  {name:'recuento', expression:'1', statistic:'COUNT'}
                ]);
                
                var chart_values = {};
                var chart_names = [];

                var ordenado = OrderBy(recuento_oferta, 'recuento DESC');

                for (var i in ordenado){
                    if (i.ciiu == ''){
                      chart_values['NO REGISTRA'] = i.recuento;
                      push(chart_names,'NO REGISTRA');
                    }else{
                      chart_values[text(i.ciiu)] = i.recuento;
                      push(chart_names,i.ciiu);
                    }                    
                };

                return {
                    type: 'media',
                    title : 'Tamaño empresarial',
                    description : 'Muestra la proporción de los tamaños de las empresas presentes en el grupo.',
                    attributes : chart_values, 
                    mediaInfos: [{
                        type : 'piechart', 
                        value : {
                          fields: chart_names,
                        }	  
                      }]
                  };
              `,
            }
          },],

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
    demandaFeatureLayer.title = "Demanda"
    this.mapView.map.layers.add(ofertaDemandaGroupLayer);

    function calculateSize(scale) {
      return 1800 / (scale / 100) * 37.795275591 + 'px'
    }

    demandaFeatureLayer.featureReduction = {
      type: "cluster",
      //@ts-ignore
      fields: [{
        name: "total_usuarios",
        onStatisticField: "total_usuarios",
        statisticType: "avg"
      }],

      clusterRadius: 25,
      renderer: {
        type: "simple",
        //@ts-ignore
        symbol: {
          type: "simple-marker"
        },
        visualVariables: [
          {
            type: "size",
            // reference aggregate field in size variable
            valueExpression: "$view.scale",
            stops: [
              {
                size: calculateSize(5000),
                value: 5000
              },
              {
                size: calculateSize(10000),
                value: 10000
              },
              {
                size: calculateSize(20000),
                value: 20000
              },
              {
                size: calculateSize(40000),
                value: 40000
              },
              {
                size: calculateSize(60000),
                value: 60000
              },
              {
                size: calculateSize(85000),
                value: 85000
              },
              {
                size: calculateSize(100000),
                value: 100000
              },
              {
                size: calculateSize(150000),
                value: 150000
              }
            ]
          },
          {
            type: "color",
            field: "total_usuarios",
            legendOptions: {
              title: "Promedio cantidad de usuarios por cluster"
            },
            stops: [
              { value: 80000, color: "#ECC30B" }, 
              { value: 120000, color: "#EEA90B" },
              { value: 160000, color: "#F18F0C" }, 
              { value: 200000, color: "#F4760D" },
              { value: 300000, color: "#F65C0D" },
              { value: 500000, color: "#F9430E" },
              { value: 750000, color: "#FC290F" },
              { value: 1000000, color: "#FF1010" }
            ]
          }
        ]
      },

      popupTemplate: {
        title: "Muestra de demanda",
        content: [{
          type: "text",
          //@ts-ignore
          text: "Este clúster representa a {cluster_count} entidades. A continuación se muestra el top 5 de bienes y servicios demandados dentro del área de interés"
        },
        {
          type: "expression",
          //@ts-ignore
          expressionInfo: {
            expression:
              `
                Expects($aggregatedFeatures, "descripcion_ciiu","total_usuarios");

                var recuento_demanda = GroupBy($aggregatedFeatures,
                                      [
                                        {name:"ciiu", expression:'descripcion_ciiu'},
                                      ],
                                      [
                                        {name:'recuento', expression:'total_usuarios', statistic:'SUM'}
                                      ]);

                var top_5 = Top(OrderBy(recuento_demanda, 'recuento DESC'), 5);
                var list = "<ol>";
                
                for (var group in top_5){
                  list +=  \`<li>\${group.ciiu}</li>\`
                };

                list += "</ol>";
               
                return {
                  type: "text",
                  text: list
                }
            `,
          }
        },
        {
          type: "text",
          //@ts-ignore
          text: "Para identificar la demanda presente en las  {cluster_count} entidades agrupadas, ubique el puntero sobre la gráfica.",
        },
        {
          type: "expression",
          //@ts-ignore
          expressionInfo: {
            expression:
              `
            Expects($aggregatedFeatures, "descripcion_ciiu","total_usuarios");

            var recuento_demanda = GroupBy($aggregatedFeatures,
                                  [
                                    {name:"ciiu", expression:'descripcion_ciiu'},
                                  ],
                                  [
                                    {name:'recuento', expression:'total_usuarios', statistic:'SUM'}
                                  ]);
            
            var recuento_sorted = OrderBy(recuento_demanda, 'recuento DESC');
            var chart_values = {};
            var chart_names = [];
                
            for (var i in recuento_sorted){
                chart_values[i.ciiu] = i.recuento;
                push(chart_names, i.ciiu);
            };
            
            return {
                type: 'media',
                title : 'Bienes y servicios demandados',
                description : 'Recuento de bienes y servicios demandados por área de influencia.',
                attributes : chart_values,
                mediaInfos: [{
                    type : 'columnchart', 
                    value : {
                      fields: chart_names,  
                    }	  
                  }]
              };
            `,
          }
        }]
      },
    };
  }
}
