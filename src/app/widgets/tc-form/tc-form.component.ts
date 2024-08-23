import { Component, OnInit, Inject, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { MapService } from "../../view/services/map.service";
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup, FormBuilder } from '@angular/forms';
import { ComponentType } from '@angular/cdk/portal';
import { FolioFormComponent } from "./folio-form/folio-form.component";
import  jsPDF from 'jspdf';
import  html2canvas  from 'html2canvas';
import * as htmlToImage from 'html-to-image';
import { toPng, toJpeg, toBlob, toPixelData, toSvg } from 'html-to-image';
import { registerLocaleData } from '@angular/common';
import es from '@angular/common/locales/es';

@Component({
  selector: 'app-tc-form',
  templateUrl: './tc-form.component.html',
  styleUrls: ['./tc-form.component.css']
})
export class TcFormComponent implements OnInit, OnDestroy {
  folioForm: ComponentType<any> = FolioFormComponent;
  isMinimized: boolean = false;
  isInfAddView: boolean = false;
  isDownload: boolean = false;
  selectFolio: FormGroup;

  layers: any;
  //verify: any;
  highlightItem: any;
  map = this.mapService.getMap();

  @ViewChild('formTC') formTC!: ElementRef;

  constructor(
    private fb: FormBuilder, 
    protected mapService: MapService,
    protected dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 
    //console.log(data);
    //console.log(data.folios);
  }

  ngOnInit(): void {
    this.selectFolio = this.fb.group({
			selectFolio: [null] 
		});
    const allLayers = this.map.allLayers;
    this.layers = this.filterLayers(allLayers['items']);
    //this.verify = this.verifyData(this.data);
    //console.log(this.verify);
    registerLocaleData( es );
  }

  ngOnDestroy() {
    this.clear();
  }  

  onMinimize() {
    this.isMinimized = true;
  }

  onMaximize() {
    this.isMinimized = false;
  }  

  onDownload() {
    var form = document.getElementById('formTC');
    htmlToImage.toPng(form)
    .then(function (dataUrl) {
          
      let PDF = new jsPDF('p', 'mm', [168, 196]);
      let position = 0;
      PDF.addImage(dataUrl, 'PNG', 0, position, 168, 196);
      PDF.save('Tarjeta_Contacto.pdf');

      // var img = new Image();
      // img.src = dataUrl;
      // document.body.appendChild(img);
    })
    .catch(function (error) {
      console.error('oops, something went wrong!', error);
    });



    // let dataForm: any = document.getElementById('formTC');
    // html2canvas(dataForm, {useCORS: true, scale: 2, allowTaint: true}).then((canvas) => {
    //   let fileWidth = 120;
    //   let fileHeight = (canvas.height * fileWidth) / canvas.width;

    //   const FILEURI = canvas.toDataURL('image/png');
    //   let PDF = new jsPDF('p', 'mm', [fileWidth, fileHeight]);
    //   let position = 0;
    //   PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
    //   PDF.save('Tarjeta_Contacto.pdf');
    // });
  }

  onClose() {
    if (document.getElementById('DialogFolio')) {
      this.dialog.getDialogById('DialogFolio').close();
    }
  }

  viewInfAdd() {
    if(this.isInfAddView){
      this.isInfAddView = false;
      this.isDownload = false;
      document.getElementById("viewInfBtn").style.backgroundColor = 'white';
      document.getElementById("viewInfBtn").style.color = '#00335C';
      if (document.getElementById('DialogFolio')) {
        this.dialog.getDialogById('DialogFolio').close();
      }
    } else{
      this.isInfAddView = true;
      this.isDownload = true;
      document.getElementById("viewInfBtn").style.backgroundColor = '#00335C';
      document.getElementById("viewInfBtn").style.color = 'white';
    }
    this.selectFolio.get('selectFolio').setValue('--');
  }

  selectFolioChange(idFolio) {
    if (idFolio === undefined){
      if (document.getElementById('DialogFolio')) {
        this.dialog.getDialogById('DialogFolio').close();
      }      
      return
    }
    const folios = this.data.folios;
    const folioData = this.search(idFolio, 'id', folios);
    //console.log(folioData);
    this.openDialog('DialogFolio', this.folioForm, { bottom: '120px', left: '670px' }, folioData)
  }  

  filterLayers(layers) {
    return layers.filter(item => {
      return !item.title.toLowerCase().includes("spot") && (item.type === 'feature' || item.type === 'map-image');
    });
  }

  clear() {
    if (this.highlightItem) {
      this.highlightItem.remove();
    }
  }

  search(nameKey, key, myArray){
    for (let i=0; i < myArray.length; i++) {
        if (myArray[i][key] === nameKey) {
            return myArray[i];
        }
    }
  }

  openDialog(id: string, component: ComponentType<unknown>, position?: {}, data?, afterClosed?) {    
    if (document.getElementById(id)) {
      this.dialog.getDialogById(id).close();
    }
    this.dialog.open(component, { id: id, autoFocus: false, hasBackdrop: false, position: position, data: data }).afterClosed().subscribe(() => {
      //console.log('Form folio is open')
    });
  } 

  
  // verifyData(features) {  
  //   let verify = 0;
  //   if (features.verificado || features.verificado === 'SI') {
  //     verify = verify + 1;
  //   }

  //   if (features.verifica_1 || features.verificado === 'SI') {
  //     verify = verify + 1;
  //   }

  //   if (features.verifica_2 || features.verificado === 'SI') {
  //     verify = verify + 1;
  //   }
  //   return verify;
  // }
}