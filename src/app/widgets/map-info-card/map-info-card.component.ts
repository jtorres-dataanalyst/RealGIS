import { Component, Inject, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DemoService } from 'src/app/view/services/demo.service';
import { DomSanitizer } from '@angular/platform-browser';
import { registerLocaleData } from '@angular/common';
import es from '@angular/common/locales/es';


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
  private bounds = this.demoService.getBounds();
  muebles = {};
  image: any;

  @ViewChild('formTC') formTC!: ElementRef;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    protected demoService: DemoService,
    private sanitizer: DomSanitizer
  ) { }

  displayedColumns = ['nombre_mueble', 'valor_muebles', 'cantidad_muebles'];

  ngOnInit(): void {
    this.muebles = this.data.muebles;
    registerLocaleData( es );
    let TYPED_ARRAY = new Uint8Array(this.data.imagen.data);
    const STRING_CHAR = TYPED_ARRAY.reduce((data, byte)=> {
      return data + String.fromCharCode(byte);
      }, '');    
    
    let base64String = btoa(STRING_CHAR);
    this.image = this.sanitizer.bypassSecurityTrustUrl('data:image/jpg;base64,' + base64String);    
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
    this.map.removeLayer(this.layer);
    this.map.fitBounds(this.bounds);
  }

}
