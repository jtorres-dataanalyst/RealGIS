import { Component, Inject, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DemoService } from 'src/app/view/services/demo.service';


@Component({
  selector: 'app-map-info-card',
  templateUrl: './map-info-card.component.html',
  styleUrls: ['./map-info-card.component.css']
})

export class MapInfoCardComponent implements OnInit, OnDestroy {
  isMinimized: boolean = false;
  isDownload: boolean = false;
  private map = this.demoService.getMap();
  private layer = this.demoService.getLayer();
  private initMat = this.demoService.getInit();
  muebles = {};

  @ViewChild('formTC') formTC!: ElementRef;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    protected demoService: DemoService
  ) { 
    console.log("Data: ", data);
  }

  displayedColumns = ['nombre_mueble', 'valor_muebles', 'cantidad_muebles'];

  ngOnInit(): void {
    this.muebles = this.data.muebles;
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
    this.map.setView([this.initMat.latitude, this.initMat.longitude], this.initMat.zomeLevel);
    this.map.removeLayer(this.layer);
  }

}
