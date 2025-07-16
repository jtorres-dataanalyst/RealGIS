import { Component, OnInit } from '@angular/core';
import { environment } from '../../../environments/environment';
import esriRequest from '@arcgis/core/request';
import { MapService } from '../../view/services/map.service';
import { FormControl } from '@angular/forms';
import Graphic from '@arcgis/core/Graphic';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer';
import Field from '@arcgis/core/layers/support/Field';
import KMLLayer from '@arcgis/core/layers/KMLLayer';
import GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer';
import * as toGeoJSON from '@tmcw/togeojson';
import JSZip from 'jszip';

@Component({
  selector: 'app-add-layer',
  templateUrl: './add-layer.component.html',
  styleUrls: ['./add-layer.component.css'],
})
export class AddLayerComponent implements OnInit {
  uploadStatus: string;
  portalUrl = environment.portalUrl;

  constructor(protected mapService: MapService) { }

  ngOnInit(){
    console.log(this.portalUrl + 'sharing/rest/content/features/generate')
  }

  uploadFile(e) {
    let fileName = e.target.value.toLowerCase().split('.');
    const type = fileName[1];
    fileName = fileName[0].replace('c:\\fakepath\\', '');
    this.uploadStatus = 'Agregando: ' + fileName + '.' + type;
    let filetype, idObject;
    switch (type) {
      case 'geojson':
        filetype = 'geojson';
        idObject = 'ObjectId';
        break;
      case 'zip':
        filetype = 'shapefile';
        idObject = 'FID';
        break;
      case 'csv':
        filetype = 'csv';
        break;
      case 'gpx':
        filetype = 'gpx';
        break;
      case 'kml':
        this.addkmlToMap_(e);
        return;
      case 'kmz':
        this.addkmlToMap_(e);
        return;          
    }
    var params = {
      name: fileName,
      targetSR: this.mapService.getViewMap().spatialReference,
      maxRecordCount: 1000,
      enforceInputFileSizeLimit: true,
      enforceOutputJsonSizeLimit: true,
      generalize: true,
      maxAllowableOffset: 10,
      reducePrecision: false,
      numberOfDigitsAfterDecimal: 2,
    };
    const myContent = {
      filetype: filetype,
      publishParameters: JSON.stringify(params),
      f: 'json',
    };
    const form = document.getElementById('uploadForm');
    var formData = new FormData();
    var file = e.target.files[0];
    formData.append('file', file);
    esriRequest('https://www.arcgis.com/sharing/rest/content/features/generate', {
      query: myContent,
      body: formData,
      responseType: 'json',
      method: 'post',
    })
      .then(
        function (response) {
          var layerName = response.data.featureCollection.layers[0].layerDefinition.name;
          this.addFileToMap(
            response.data.featureCollection,
            idObject,
            layerName
          );
          this.uploadStatus = 'Agregado: ' + layerName;
        }.bind(this)
      )
      .catch(
        function (error) {
          this.uploadStatus = 'Error: ' + error.message;
        }.bind(this)
      );
  }

  async addkmlToMap(event: any){
    const file = event.target.files[0];
    console.log(file)

    if (!file) return;

    // Crear una URL temporal del archivo local
    const blobUrl = URL.createObjectURL(file);

    const kmlLayer = new KMLLayer({
      url: 'https://developers.arcgis.com/javascript/latest/sample-code/layers-kml/live/data/fires.kml',
      title: 'Incendios Forestales'//file.name,
    });

    this.mapService.getViewMap().map.add(kmlLayer);

    // Opcional: hacer zoom al contenido
    await kmlLayer.when();
    const extent = await kmlLayer.fullExtent;
    if (extent) {
      this.mapService
      .getViewMap()
      .goTo(extent.expand(1.2))
      .catch(function (error) {
        if (error.name != 'AbortError') {
          console.error(error);
        }
      });
    }
  }

  async addkmlToMap_(event: any){
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    if (file.name.endsWith('.kml')) {
      // Caso KML normal
      this.processKMLFile(file);
    } else if (file.name.endsWith('.kmz')) {
      // Caso KMZ (zip)
      await this.processKMZFile(file);
    } else {
      alert('Por favor, seleccione un archivo .kml o .kmz');
    }
  }

  private processKMLFile(file: File): void {
    let fileName = file.name.toLowerCase().split('.');
    const reader = new FileReader();
    reader.onload = () => {
      const parser = new DOMParser();
      const kmlText = reader.result as string;
      const kmlDom = parser.parseFromString(kmlText, 'text/xml');

      this.addGeoJSONLayerFromKMLDom(kmlDom, fileName[0]);
    };
    reader.readAsText(file);
  }

  private async processKMZFile(file: File): Promise<void> {
    let fileName = file.name.toLowerCase().split('.');
    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);

    // Buscar el archivo .kml dentro del zip
    const kmlFile = Object.values(zip.files).find(f => f.name.endsWith('.kml'));

    if (!kmlFile) {
      alert('No se encontró archivo .kml dentro del .kmz');
      return;
    }

    const kmlText = await kmlFile.async('text');
    const parser = new DOMParser();
    const kmlDom = parser.parseFromString(kmlText, 'text/xml');

    this.addGeoJSONLayerFromKMLDom(kmlDom, fileName[0]);
  }

  private addGeoJSONLayerFromKMLDom(kmlDom: Document, filename: string): void {
    const geojson = toGeoJSON.kml(kmlDom);
    const geometryType = this.detectGeometryType(geojson);

    const renderer = this.getRendererByGeometry(geometryType);

    const blob = new Blob([JSON.stringify(geojson)], { type: 'application/json' });
    const geojsonUrl = URL.createObjectURL(blob);

    const geojsonLayer = new GeoJSONLayer({
      url: geojsonUrl,
      title: filename,
      renderer
    });

    this.mapService.getViewMap().map.add(geojsonLayer);

    geojsonLayer.when(() => {
      if (geojsonLayer.fullExtent) {
        this.mapService
        .getViewMap()
        .goTo(geojsonLayer.fullExtent.expand(1.2))
        .catch(function (error) {
          if (error.name != 'AbortError') {
            console.error(error);
          }
        });
      }
    });
  }

  private detectGeometryType(geojson: any): string {
    const features = geojson.features;
    for (const feature of features) {
      const geom = feature.geometry;
      if (geom && geom.type) {
        return geom.type;
      }
    }
    return 'Point';
  }

  private getRendererByGeometry(type: string): any {
    switch (type) {
      case 'Point':
      case 'MultiPoint':
        return {
          type: 'simple',
          symbol: {
            type: 'simple-marker',
            style: 'circle',
            color: 'red',
            size: 8
          }
        };
      case 'LineString':
      case 'MultiLineString':
        return {
          type: 'simple',
          symbol: {
            type: 'simple-line',
            color: 'blue',
            width: 2
          }
        };
      case 'Polygon':
      case 'MultiPolygon':
        return {
          type: 'simple',
          symbol: {
            type: 'simple-fill',
            color: [0, 0, 255, 0.2],
            outline: {
              color: 'blue',
              width: 1
            }
          }
        };
      default:
        return {
          type: 'simple',
          symbol: {
            type: 'simple-marker',
            color: 'gray',
            size: 6
          }
        };
    }
  }  

  addFileToMap(features, idObject, layerName) {
    var sourceGraphics = [];
    var layers = features.layers.map(function (layer) {
      var graphics = layer.featureSet.features.map(function (feature) {
        var graph = Graphic.fromJSON(feature);
        return graph;
      });
      sourceGraphics = sourceGraphics.concat(graphics);
      var featureLayer = new FeatureLayer({
        objectIdField: idObject,
        source: graphics,
        fields: layer.layerDefinition.fields.map(function (field) {
          return Field.fromJSON(field);
        }),
      });
      return featureLayer;
    });
    layers[0].title = layerName;
    this.mapService.getViewMap().map.addMany(layers);
    this.mapService
      .getViewMap()
      .goTo(sourceGraphics)
      .catch(function (error) {
        if (error.name != 'AbortError') {
          console.error(error);
        }
      });
    this.mapService.getViewMap().popup.defaultPopupTemplateEnabled = true;
  }
}
