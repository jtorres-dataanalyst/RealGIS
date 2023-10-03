import { Component, OnInit } from '@angular/core';
import * as Cesium from 'cesium';

@Component({
  selector: 'app-scene-view',
  templateUrl: './scene-view.component.html',
  styleUrls: ['./scene-view.component.css']
})
export class SceneViewComponent implements OnInit {

  constructor() {
  }
  async ngOnInit(): Promise<void> {
    // Grant CesiumJS access to your ion assets, this is done using cesium ION, 
    Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIxMTk3ZTdlYS1jNzNhLTQzZWQtYjg1Ny1hYjI4ZjBiY2IwNDgiLCJpZCI6MTY5MTY5LCJpYXQiOjE2OTU5MzYwMDl9.UjCG4QIVArOfio74T54m7jThqlvZ4bVDxVtZ3DokLmc";
    const cesiumContainer = document.getElementById('cesiumContainer');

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


    try {
      // const widget = new Cesium.CesiumWidget("cesiumContainer")
      const widget = new Cesium.CesiumWidget(cesiumContainer, {
        // timeline: false,
        // animation: false,       
        terrainProvider: await Cesium.CesiumTerrainProvider.fromIonAssetId(
          //2297448
          1
        ),
      });
      const provider = new Cesium.WebMapServiceImageryProvider({...imgOption
      });
      const imageryLayer = new Cesium.ImageryLayer(provider,{});


      widget.imageryLayers.add(imageryLayer);
    } catch (error) {
      console.log(error);
    }
  }
}
