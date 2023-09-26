import { Component, OnInit } from '@angular/core';
import * as Cesium from 'cesium';

@Component({
  selector: 'app-scene-view',
  templateUrl: './scene-view.component.html',
  styleUrls: ['./scene-view.component.css']
})
export class SceneViewComponent implements OnInit{

 constructor(){
 }
 ngOnInit(): void {
  const cesiumContainer = document.getElementById('cesiumContainer');
  const viewer = new Cesium.Viewer(cesiumContainer);
 }
}
