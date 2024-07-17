import { Component, OnInit, OnDestroy, ViewChild,  AfterViewInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MapService } from "../../view/services/map.service";
import { ModalComponent } from 'src/app/home/components/modal/modal.component';
import { MatDialog } from '@angular/material/dialog';
import { ComponentType } from '@angular/cdk/portal';
import { TcFormComponent } from "../tc-form/tc-form.component";

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent implements OnInit, OnDestroy, AfterViewInit {
  modal: ComponentType<any> = ModalComponent;
  tcForm: ComponentType<any> = TcFormComponent;

  isMinimized: boolean = false;
  searchForm = new FormGroup({
    idcredit: new FormControl(''),
    acreditado: new FormControl(''),
    cedula: new FormControl('')
  });

  layers: any;
  progressBar = false;
  noResults = false;
  searchResults: any[] = [];
  highlightItem: any;
  map = this.mapService.getMap();

  constructor(protected mapService: MapService, protected dialog: MatDialog) { }

  ngOnInit(): void {
    const allLayers = this.map.allLayers;
    this.layers = this.filterLayers(allLayers['items']);
  }

  ngAfterViewInit() {
    //console.log(this.tcForm.isMinimized);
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

  searchFeatures() {
    this.searchResults = [];
    this.progressBar = true;

    const { idcredit, acreditado, cedula } = this.searchForm.value;
    const conditions = [];

    if (idcredit) {
      conditions.push(`id_credit = '${idcredit}'`);
    }
    if (acreditado) {
      conditions.push(`acreditado = '${acreditado}'`);
    }
    if (cedula) {
      conditions.push(`cedula = '${cedula}'`);
    }

    const consulta = conditions.length > 0 ? conditions.join(' AND ') : '1=1';

    const prioritariosLayer = this.layers.find(layer => layer.title.toLowerCase().includes('verificados'));

    if (prioritariosLayer) {
      prioritariosLayer.queryFeatures({
        returnGeometry: true,
        outFields: ["*"],
        where: consulta,
        start: 0,
        num: 1000
      }).then((response) => {
        this.progressBar = false;
        if (response.features.length) {
          this.searchResults = response.features;
          this.noResults = false;
        } else {
          this.noResults = true;
        }
      }).catch((error) => {
        this.progressBar = false;
        this.noResults = true;
      });
    } else {
      this.progressBar = false;
      this.noResults = true;
    }
  }

  clear() {
    this.searchResults = [];
    this.progressBar = false;
    this.noResults = false;
    this.searchForm.reset();
    if (this.highlightItem) {
      this.highlightItem.remove();
    }
  }

  viewAttributesFeature(feature) {
    if (this.mapService.getViewMap().popup.visible) {
      this.mapService.getViewMap().popup.visible = false;
    }
    this.mapService.getViewMap().popup.dockEnabled = true;
    this.mapService.getViewMap().popup.spinnerEnabled = true;
    this.mapService.getViewMap().popup.collapseEnabled = false;
    this.mapService.getViewMap().popup.highlightEnabled = false;
    this.mapService.getViewMap().popup.dockOptions = {
      buttonEnabled: false,
      position: 'bottom-center'
    };
    this.mapService.getViewMap().popup.open({
      features: [feature]
    });
  }

  zoomFeature(feature) {
    const viewMap = this.mapService.getViewMap();
    const popup = viewMap.popup;
    const layer = feature.layer || feature.sourceLayer.layer;

    viewMap.goTo(feature);

    popup.visible ? popup.close() : null;
    viewMap.whenLayerView(layer).then(layerView => {
      this.highlightItem ? this.highlightItem.remove() : null;
      this.highlightItem = layerView.highlight(feature);
    });
  }

  filterLayers(layers) {
    return layers.filter(item => {
      return !item.title.toLowerCase().includes("spot") && (item.type === 'feature' || item.type === 'map-image');
    });
  }

  editForm(foundFeature) {
    this.dialog.open(this.modal, { autoFocus: false, hasBackdrop: false, data: foundFeature.attributes });
  }

  removeFeature(feature) {
    const index = this.searchResults.indexOf(feature);
    if (index > -1) {
      this.searchResults.splice(index, 1);
    }
    if (this.highlightItem) {
      this.highlightItem.remove();
      this.highlightItem = null;
    }
  }

  viewTCForm(feature){
    // viewTCForm(){
    var resultItems = [];
    var featureAttributes = feature.attributes;
    console.log(featureAttributes);
    for (var attr in featureAttributes) {
      resultItems.push("<b>" + attr + ":</b>  " + featureAttributes[attr] + "<br>");
    }
  
    const viewMap = this.mapService.getViewMap();
    const popup = viewMap.popup;

    const layer = feature.layer || feature.sourceLayer.layer;
    viewMap.goTo(feature);
    popup.visible ? popup.close() : null;
    viewMap.whenLayerView(layer).then(layerView => {
      this.highlightItem ? this.highlightItem.remove() : null;
      this.highlightItem = layerView.highlight(feature);
    });
    

    const arrayData = {
      idcredit: '12345678',
      acreditado: 'BCD123456789',
      nombre: 'Cesar David Revelo Apraez',
      cedula: '1.085.270.555',
      celular: '3005030081',
      telefono_v: '+57 3005030081',
      telefono_o: '+57 3005030081',
      direccion: 'Calle 9 # 40-04 Ed Atures Apto 606, Mariluz 3',
      dirlaboral: 'Calle 9 # 40-04 Ed Atures Apto 606, Mariluz 3',
      correo: 'ing.revelo@gmail.com',   
      producto: 'Prestamo Hipotecario',
      saldo: '200.000,85',
      lmpr_nomb: 'Panamá',
      lmdi_nomb: 'Arraijan, Veracruz (08005)',
      corregimiento: 'Panamá Pacifico Woodlands',
      dir_hipotecta: 'Casa 170',
      telefono_1: '2298550',
      telefono_2: '2298550',
      telefono_a: '2298550',
      folios: [
        {
          id: 1,
          nombre: 'Folio 1',
          numero: '12345',
          ubicacion: '8001',
          direccion: 'CRA 5A E # 16-29 BARRIO lORENZO, MUNICIPIO DE PASTO, DEPARTAMENTO DE NARIÑO - COLOMBIA', 
        },
        {
          id: 2,
          nombre: 'Folio 2',
          numero: '67891',
          ubicacion: '8002',
          direccion: 'CRA 5A E # 16-29 BARRIO lORENZO, MUNICIPIO DE PASTO, DEPARTAMENTO DE NARIÑO - COLOMBIA', 
        },
        {
          id: 3,
          nombre: 'Folio 3',
          numero: '34567',
          ubicacion: '8003',
          direccion: 'CRA 5A E # 16-29 BARRIO lORENZO, MUNICIPIO DE PASTO, DEPARTAMENTO DE NARIÑO - COLOMBIA', 
        },
      ]      
    };

    this.openDialog('DialogTC', this.tcForm, { top: '200px', left: '150px' }, arrayData)

  }

  openDialog(id: string, component: ComponentType<unknown>, position?: {}, data?, afterClosed?) {    
    if (document.getElementById(id)) {
      this.dialog.getDialogById(id).close();
    }
    if (document.getElementById('DialogFolio')) {
      this.dialog.getDialogById('DialogFolio').close();
    }    
    this.dialog.open(component, { id: id, autoFocus: false, hasBackdrop: false, position: position, data: data }).afterClosed().subscribe(() => {
      //console.log('Form is open')
    });
  } 

}
