import { Injectable } from '@angular/core';
import * as L from 'leaflet';

@Injectable({
  providedIn: 'root'
})
export class DemoService {
  map: L.Map;
  layer: L.Layer;

  initMap = {
    latitude: 4.124682799391505,
    longitude: -73.59794377805194,
    zomeLevel: 12
  }
  constructor() { }

  setMap(map: L.Map) {
    this.map = map;
  }

  setLayer(layer: L.Layer) {
    this.layer = layer;
  }

  getMap() {
    return this.map;
  }  

  getLayer() {
    return this.layer;
  }  

  getInit() {
    return this.initMap;
  }    

}
