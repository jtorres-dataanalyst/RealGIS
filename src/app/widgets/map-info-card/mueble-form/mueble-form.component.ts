import { Component, Inject, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { registerLocaleData } from '@angular/common';
import es from '@angular/common/locales/es';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-mueble-form',
  templateUrl: './mueble-form.component.html',
  styleUrls: ['./mueble-form.component.css']
})
export class MuebleFormComponent implements OnInit {
  isMinimized: boolean = false;
  title: any;
  muebles = {};
  @ViewChild('formMueble') formMueble!: ElementRef;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private sanitizer: DomSanitizer,
  ) { 
    console.log(data);
  }  

  displayedColumns = ['nombre_mueble', 'estado_mueble', 'valor_mueble', 'foto_mueble'];

  ngOnInit(): void {
    this.title = "Detalle del Mueble";
    this.muebles = this.data;
    registerLocaleData( es );
  }

  onClose() {

  }

  onMinimize() {
    this.isMinimized = true;
  }

  onMaximize() {
    this.isMinimized = false;
  }  
  
  displayImage(imgData: any){
    // if (imgData){
      let TYPED_ARRAY = new Uint8Array(imgData.data);
      const STRING_CHAR = String.fromCharCode.apply(null, TYPED_ARRAY);
      //const STRING_CHAR = TYPED_ARRAY.reduce((data, byte)=> {
      //  return data + String.fromCharCode(byte);
      //  }, '');    
      let base64String = btoa(STRING_CHAR);
      return this.sanitizer.bypassSecurityTrustUrl('data:image/jpg;base64,' + base64String);
    // } else {
    //   return "Soy Imagen"
    // }
  }  

}
