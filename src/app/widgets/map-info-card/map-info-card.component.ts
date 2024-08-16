import { Component, Inject, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DemoService } from 'src/app/view/services/demo.service';
import { environment } from 'src/environments/environment';

// export interface MueblesPredio {
//   nombre_mueble: string;
//   valor_muebles: number;
//   cantidad_muebles: number;
// }

// const ELEMENT_DATA: MueblesPredio[] = [
//   {nombre_mueble: 'Prueba', valor_muebles: 125879, cantidad_muebles: 8},
//   {nombre_mueble: 'Prueba', valor_muebles: 125879, cantidad_muebles: 9},
//   {nombre_mueble: 'Prueba', valor_muebles: 125879, cantidad_muebles: 7},
// ];

@Component({
  selector: 'app-map-info-card',
  templateUrl: './map-info-card.component.html',
  styleUrls: ['./map-info-card.component.css']
})

// export class TableBasicExample {
//   displayedColumns: string[] = ['nombre_mueble', 'valor_muebles', 'cantidad_muebles'];
//   dataSource = ELEMENT_DATA;
// }

export class MapInfoCardComponent implements OnInit, OnDestroy {
  isMinimized: boolean = false;
  isDownload: boolean = false;
  latitude = environment.latitude;
  longitude = environment.longitude;
  zomeLevel = environment.zomeLevel;
  map = this.demoService.getMap();

  @ViewChild('formTC') formTC!: ElementRef;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    protected demoService: DemoService
  ) { 
    console.log("Data: ", data);
  }

  ngOnInit(): void {

  }

  ngOnDestroy() {
    
  }

  onMinimize() {
    this.isMinimized = true;
  }

  onMaximize() {
    this.isMinimized = false;
  }    

  onClose() {
    this.map.setView([this.latitude, this.longitude], this.zomeLevel);

  }

}
