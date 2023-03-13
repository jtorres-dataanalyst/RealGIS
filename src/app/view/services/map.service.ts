import { Injectable } from '@angular/core';
import { ActiveService } from './active.service';
import Graphic from '@arcgis/core/Graphic';
import Collection from '@arcgis/core/core/Collection';
import Point from '@arcgis/core/geometry/Point';
import SimpleRenderer from '@arcgis/core/renderers/SimpleRenderer';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer';
import MapView from '@arcgis/core/views/MapView';
import * as reactiveUtils from "@arcgis/core/core/reactiveUtils";
import Circle from "@arcgis/core/geometry/Circle";
import { PanoramicService } from './panoramic.service';
import { MatSnackBar } from "@angular/material/snack-bar";
import { environment } from 'src/environments/environment';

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
    private panoramicService: PanoramicService,
    private _snackBar: MatSnackBar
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
    if (!currentSceneCoordinates){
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
          panelClass: '.custom-panel'
        });
      }
    })
  }
}
