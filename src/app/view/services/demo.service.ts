import { Injectable } from '@angular/core';
import * as L from 'leaflet';

@Injectable({
  providedIn: 'root'
})
export class DemoService {
  map: L.Map;

  initMap = {
    latitude: 4.124682799391505,
    longitude: -73.59794377805194,
    zomeLevel: 12
  }
  constructor() { }

  setMap(map: L.Map) {
    this.map = map;
  }

  getMap() {
    return this.map;
  }  

  getInit() {
    return this.initMap;
  }    

}
