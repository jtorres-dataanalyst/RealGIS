import { Component, Inject, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DemoService } from 'src/app/view/services/demo.service';
import { DomSanitizer } from '@angular/platform-browser';
import { registerLocaleData } from '@angular/common';
import es from '@angular/common/locales/es';

import { DbtablesService } from '../../home/services/dbtables/dbtables.service';
import { ComponentType } from '@angular/cdk/portal';
import { MatDialog } from '@angular/material/dialog';
import { MuebleFormComponent } from "./mueble-form/mueble-form.component";


@Component({
  selector: 'app-map-info-card',
  templateUrl: './map-info-card.component.html',
  styleUrls: ['./map-info-card.component.css']
})

export class MapInfoCardComponent implements OnInit, OnDestroy {
  muebleForm: ComponentType<any> = MuebleFormComponent;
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
    private sanitizer: DomSanitizer,
    protected dialog: MatDialog,
    private dbtablesService: DbtablesService,
  ) { }

  displayedColumns = ['nombre_mueble', 'valor_muebles', 'cantidad_muebles', 'id_muebles'];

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
    if (document.getElementById('DialogDetalleMueble')) {
      this.dialog.getDialogById('DialogDetalleMueble').close();
    }
    this.map.removeLayer(this.layer);
    this.map.fitBounds(this.bounds);
  }

  openMuebleForm(idMuebles: any){
    const strArray = '('+ idMuebles +')';
    this.dbtablesService.detalleMuebles(strArray).subscribe(data => {
      this.viewTCForm(data);
    });
  }

  viewTCForm(data: any[]){
    this.openDialog('DialogDetalleMueble', this.muebleForm, { bottom: '420px', left: '570px' }, data)
  }    

  openDialog(id: string, component: ComponentType<unknown>, position?: {}, data?, afterClosed?) {    
    if (document.getElementById(id)) {
      this.dialog.getDialogById(id).close();
    }
    this.dialog.open(component, { id: id, autoFocus: false, hasBackdrop: false, position: position, data: data }).afterClosed().subscribe(() => {
    });
  }  

}
