import { Injectable } from '@angular/core';
import { ActiveService } from './active.service';
import { MarkerService } from './marker.service';
import Graphic from '@arcgis/core/Graphic';
import Collection from '@arcgis/core/core/Collection';
import Point from '@arcgis/core/geometry/Point';
import SimpleRenderer from '@arcgis/core/renderers/SimpleRenderer';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer';
import MapView from '@arcgis/core/views/MapView';
import Color from '@arcgis/core/Color';

@Injectable({
  providedIn: 'root',
})
export class MapService {
  actuallyCategory: string = '';
  actuallyLayer: string = '';
  actuallyForm: string = '';
  actuallyFormId: string = '';
  markersLayer: any;
  markersLayerView: any;
  dataMarkers: any;
  markersSource = new Collection();
  mapView: MapView;
  highlight: any;
  sceneActiveStart: any;

  constructor(
    private activeService: ActiveService,
    private markerService: MarkerService
  ) {}

  setViewMap(map) {
    this.mapView = map;
  }

  getViewMap() {
    return this.mapView;
  }

  addMarkers(krpano) {
    this.createLayerMarkers(krpano);
    this.markersLayer.visible = true;
  }

  sceneActive(krpano) {
    let setMarkerActive = () => {
      let featureSceneActive = this.markersSource.find(function (feature) {
        return (
          feature.attributes.sceneName ===
          krpano.get('scene[get(xml.scene)].name')
        );
      });
      if (this.highlight) {
        this.highlight.remove();
      }
      if (this.markersLayerView) {
        this.highlight = this.markersLayerView.highlight(featureSceneActive);
        this.mapView.goTo(featureSceneActive);
        this.mapView.zoom = 20;
        this.markersLayer.renderer.symbol.size = 9;
        this.markersLayer.renderer.symbol.outline.width = 0.5;
      }
    };
    setMarkerActive();
    krpano.set('events.onnewscene', setMarkerActive);
  }

  getDataMarkers() {
    if (this.markersSource.length == 0) {
      this.markerService.getAllMarkers().subscribe((data: {}) => {
        this.dataMarkers = data;
        this.dataMarkers.forEach((dataMarker, index) => {
          let marker = new Graphic({
            geometry: new Point({
              latitude: dataMarker.Latitud,
              longitude: dataMarker.Longitud,
            }),
            attributes: {
              sceneName: dataMarker.Scene,
              ObjectID: index,
            },
          });
          this.markersSource.add(marker);
        });
      });
    }
  }

  createLayerMarkers(krpano) {
    if (!this.markersLayer) {
      let markerSymbol = {
        type: 'simple-marker',
        color: 'cyan',
        size: 10,
        outline: {
          color: 'black',
          width: 0.4,
        },
      };

      this.markersLayer = new FeatureLayer({
        source: this.markersSource,
        objectIdField: 'ObjectID',
        fields: [
          {
            name: 'ObjectID',
            type: 'oid',
          },
          {
            name: 'sceneName',
            type: 'string',
          },
        ],
        geometryType: 'point',
        renderer: new SimpleRenderer({
          symbol: markerSymbol,
        }),
        popupEnabled: false,
        visible: false,
        outFields: ['*'],
        title: 'Marcadores de escenas 360',
      });

      this.mapView.map.add(this.markersLayer);
      this.mapView.whenLayerView(this.markersLayer).then(
        function (layerView) {
          this.markersLayerView = layerView;
          this.sceneActive(krpano);
        }.bind(this)
      );

      this.mapView.on(
        'mouse-wheel',
        function () {
          var radius = 0;
          if (this.mapView.zoom > 15) {
            radius = (this.mapView.zoom - 11) / 1.5;
          } else {
            radius = 0.4;
          }
          this.markersLayer.renderer.symbol.size = radius;
          this.markersLayer.renderer.symbol.outline.width = (radius - 1) / 10;
        }.bind(this)
      );

      this.mapView.highlightOptions = {
        color: new Color('red'),
      };
      this.mapView.on(
        'click',
        function (event) {
          const opts = {
            include: this.markersLayer,
          };
          this.mapView.hitTest(event, opts).then((response) => {
            if (response.results.length) {
              const graphic = response.results[0].graphic;
              if (this.highlight) {
                this.highlight.remove();
              }
              this.highlight = this.markersLayerView.highlight(graphic);
              let xmlsceneSelect =
                graphic.attributes.sceneName.substring(6, 16) + '.xml';
              krpano.call(
                'loadpanoscene(xml/' +
                  xmlsceneSelect +
                  ',' +
                  graphic.attributes.sceneName +
                  ', null, MERGE, NOBLEND);'
              );
            }
          });
        }.bind(this)
      );
    }
  }

  removeMarkers() {
    this.markersLayer.visible = false;
  }

  addActives() {
    
    if (this.actuallyFormId != "") {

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
        formulario_id: this.actuallyFormId,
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
        if ( layer.title === 'Activos') {
          this.mapView.map.remove(layer);
        }
         return true
      }.bind(this));
this.mapView.map.add(activesLayer);
      });
    }
  }

  setActuallyCategory(category) {
    this.actuallyCategory = category;
  }

  setActuallyLayer(layer) {
    this.actuallyLayer = layer;
  }

  setActuallyForm(form) {
    this.actuallyForm = form;
  }

  setActuallyFormId(formId) {
    this.actuallyFormId = formId;
  }

  getActuallyCategory() {
    return this.actuallyCategory;
  }

  getActuallyLayer() {
    return this.actuallyLayer;
  }

  getActuallyForm() {
    return this.actuallyForm;
  }

  getActuallyFormId() {
    return this.actuallyFormId;
  }
}
