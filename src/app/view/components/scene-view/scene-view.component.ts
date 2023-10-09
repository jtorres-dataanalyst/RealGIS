import { Component, OnInit } from '@angular/core';
import * as Cesium from 'cesium';
import { MapService } from '../../services/map.service';

@Component({
  selector: 'app-scene-view',
  templateUrl: './scene-view.component.html',
  styleUrls: ['./scene-view.component.css']
})
export class SceneViewComponent implements OnInit {
  myButton = document.createElement("button");
  viewer: any;

  constructor(protected mapService: MapService,) {
  }
  async ngOnInit() {
    // Grant CesiumJS access to your ion assets, this is done using cesium ION, 
    Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIxMTk3ZTdlYS1jNzNhLTQzZWQtYjg1Ny1hYjI4ZjBiY2IwNDgiLCJpZCI6MTY5MTY5LCJpYXQiOjE2OTU5MzYwMDl9.UjCG4QIVArOfio74T54m7jThqlvZ4bVDxVtZ3DokLmc";
    const cesiumContainer = document.getElementById('cesiumContainer');
    // this.myButton = document.createElement("button");

    let imgOption = {
      tiled: false,
      url: 'https://sahagun.realidad5.com/geoserver/Amaga/wms?',
      layers: 'Amaga:ortofotoprueba',
      parameters: {
        service: 'WMS',
        format: 'image/png',
        transparent: true
      },
    }

    this.viewer = new Cesium.Viewer(cesiumContainer, {
      timeline: false,
      animation: false,
      // terrain: Cesium.Terrain.fromWorldTerrain(),
      baseLayerPicker: false,
      scene3DOnly: true,
      fullscreenButton: false,
      terrainProvider: await Cesium.CesiumTerrainProvider.fromIonAssetId(
        2297448
      ),
    });

    const provider = new Cesium.WebMapServiceImageryProvider({
      ...imgOption
    });
    const imageryLayer = new Cesium.ImageryLayer(provider, {});


    this.viewer.imageryLayers.add(imageryLayer);

    const toolbar = document.querySelector("div.cesium-viewer-toolbar");
    const modeButton = document.querySelector("span.cesium-sceneModePicker-wrapper");




    this.myButton.classList.add("cesium-button", "cesium-toolbar-button");
    this.myButton.innerHTML = "<svg:svg class='cesium-svgPath-svg' width='32' height='32' viewBox='0 0 32 32' > </svg:svg>";
    this.myButton.addEventListener("click", ()=>{this.syncWith2DView()});
    toolbar.insertBefore(this.myButton, modeButton);

    const geocoderButton = document.querySelector("input.cesium-geocoder-input");
    geocoderButton.setAttribute('placeholder', 'Busqueda de lugares')


  }
// zoomToAltitude function was calculated using the best fit from manually sampled data (funcion approximation - this is an ab exponential regression)
  zoomToAltitude(x) {
    return 45018818.8902 * Math.pow(0.5636, x);
  }

  syncWith2DView() {
    const [lat, lon, zoom] = this.mapService.getCurrentCenter();
    const altitude = this.zoomToAltitude(zoom);
    this.viewer.camera.setView({ destination: Cesium.Cartesian3.fromDegrees(lon, lat, altitude ) });
  }

}
