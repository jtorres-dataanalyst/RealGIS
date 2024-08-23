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
    if (document.getElementById("DialogTC")) {
      this.dialog.getDialogById("DialogTC").close();
    }    
    this.searchResults = [];
    this.progressBar = true;

    const { idcredit, acreditado, cedula } = this.searchForm.value;
    const conditions = [];

    if (idcredit) {
      conditions.push(`idcredit = '${idcredit}'`);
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
    // if (document.getElementById("DialogTC")) {
    //   this.dialog.getDialogById("DialogTC").close();
    // }    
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
    //viewTCForm(){
    const featureAttributes = feature.attributes;
    //console.log(featureAttributes);
    const viewMap = this.mapService.getViewMap();
    const popup = viewMap.popup;

    const layer = feature.layer || feature.sourceLayer.layer;
    viewMap.goTo(feature);
    popup.visible ? popup.close() : null;
    viewMap.whenLayerView(layer).then(layerView => {
      this.highlightItem ? this.highlightItem.remove() : null;
      this.highlightItem = layerView.highlight(feature);
    });
    
    //const nombreCompleto = featureAttributes.prim_nom + " " + featureAttributes.seg_nom + " " + featureAttributes.prim_apel + " " + featureAttributes.seg_apel;
    const arrayFolios = this.getArrayFolios(featureAttributes);
    //const arrayDireccion = this.getArrayDireccion(featureAttributes.dir_geo);

    const arrayData = {
      idcredit: featureAttributes.idcredit,
      acreditado: featureAttributes.acreditado,
      nombre: featureAttributes.nombre,
      cedula: featureAttributes.cedula,
      celular: featureAttributes.celular,
      telefono_v: featureAttributes.tel_viv,
      telefono_o: featureAttributes.tel_ofic,
      direccion: featureAttributes.dir_resid,
      dirlaboral: featureAttributes.dir_labor,
      correo: featureAttributes.email,   
      producto: featureAttributes.tip_produc.toUpperCase(),
      saldo: featureAttributes.saldo,
      //lmpr_nomb: arrayDireccion.provincia,
      //lmdi_nomb: arrayDireccion.distrito,
      //corregimiento: arrayDireccion.corregimiento,
      dir_hipotecta: featureAttributes.dir_ga_inm,
      telefono_1: featureAttributes.tel_aux1,
      telefono_2: featureAttributes.tel_aux2,
      telefono_a: featureAttributes.tel_aux3,
      verificado: featureAttributes.verificado,
      verifica_1: featureAttributes.verifica_1,
      verifica_2: featureAttributes.verifica_2,
      folios: arrayFolios,
      dias_mora: featureAttributes.gaveta
    };

    // const arrayData = {
    //   idcredit: '12345678',
    //   acreditado: 'BCD123456789',
    //   nombre: 'Cesar David Revelo Apraez',
    //   cedula: '1.085.270.555',
    //   celular: '3005030081',
    //   telefono_v: '+57 3005030081',
    //   telefono_o: '+57 3005030081',
    //   direccion: 'Calle 9 # 40-04 Ed Atures Apto 606, Mariluz 3',
    //   dirlaboral: 'Calle 9 # 40-04 Ed Atures Apto 606, Mariluz 3',
    //   correo: 'ing.revelo@gmail.com',   
    //   producto: 'PRESTAMO HIPOTECARIO',
    //   saldo: '200.000,85',
    //   lmpr_nomb: 'Panamá',
    //   lmdi_nomb: 'Arraijan, Veracruz (08005)',
    //   corregimiento: 'Panamá Pacifico Woodlands',
    //   dir_hipotecta: 'Casa 170',
    //   telefono_1: '2298550',
    //   telefono_2: '2298550',
    //   telefono_a: '2298550',
    //   verificado: 'NO',
    //   verifica_1: 'NO',
    //   verifica_2: 'NO',
    //   folios: 
    //   [
    //     {
    //       id: 1,
    //       nombre: 'Folio 1',
    //       numero: '12345',
    //       ubicacion: '8001',
    //       direccion: 'CRA 5A E # 16-29 BARRIO lORENZO, MUNICIPIO DE PASTO, DEPARTAMENTO DE NARIÑO - COLOMBIA', 
    //     },
    //     {
    //       id: 2,
    //       nombre: 'Folio 2',
    //       numero: '67891',
    //       ubicacion: '8002',
    //       direccion: 'CRA 5A E # 16-29 BARRIO lORENZO, MUNICIPIO DE PASTO, DEPARTAMENTO DE NARIÑO - COLOMBIA', 
    //     },
    //     {
    //       id: 3,
    //       nombre: 'Folio 3',
    //       numero: '34567',
    //       ubicacion: '8003',
    //       direccion: 'CRA 5A E # 16-29 BARRIO lORENZO, MUNICIPIO DE PASTO, DEPARTAMENTO DE NARIÑO - COLOMBIA', 
    //     },
    //   ]      
    // };    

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

  getArrayFolios(features?: {}) {  
    var arrayFolios = [];
    const varNames = [
      {numero: 'folio_r1', ubicacion: 'ubi1', direccion: 'direccion1'},
      {numero: 'folio_r2', ubicacion: 'ubi2', direccion: 'direccion2'},
      {numero: 'folio_r3', ubicacion: 'ubi3', direccion: 'direccion3'},
      {numero: 'folio_r4', ubicacion: 'ubi4', direccion: 'direccion4'},
      {numero: 'folio_r5', ubicacion: 'ubi5', direccion: 'direccion5'},
      {numero: 'folio_r6', ubicacion: 'ubi6', direccion: 'direccion6'},
      {numero: 'folio_r7', ubicacion: 'ubi7', direccion: 'direccion7'},
      {numero: 'folio_r8', ubicacion: 'ubi8', direccion: 'direccion8'},
      {numero: 'folio_r9', ubicacion: 'ubi9', direccion: 'direccion9'},
      {numero: 'folio_r10', ubicacion: 'ubi10', direccion: 'direccion10'},
      {numero: 'folio_r11', ubicacion: 'ubi11', direccion: 'direccion11'},
      {numero: 'folio_r12', ubicacion: 'ubi12', direccion: 'direccion12'},
      {numero: 'folio_r13', ubicacion: 'ubi13', direccion: 'direccion13'},
      {numero: 'folio_r14', ubicacion: 'ubi14', direccion: 'direccion14'},
      {numero: 'folio_r15', ubicacion: 'ubi15', direccion: 'direccion15'},
      {numero: 'folio_r16', ubicacion: 'ubi16', direccion: 'direccion16'}
    ];
    varNames.forEach(function(varName, index) {
      if (!features[varName.numero] || features[varName.numero] === ' ') {
        return arrayFolios
      }
      let id_ = index + 1; 
      arrayFolios.push(
        {
          id: id_,
          nombre: 'Folio ' + id_,
          numero: features[varName.numero],
          ubicacion: features[varName.ubicacion],
          direccion: features[varName.direccion],
        }
      )
    });    
    return arrayFolios          
  }   

  getArrayDireccion(direccion?: string) { 
    const arrayDireccion = {
      provincia: '',
      distrito: '',
      corregimiento: '',
      complemento: ''
    } 
    if (!direccion || direccion === ' ') {
      return arrayDireccion
    }
    const arrayAux = direccion.split(",");
    return arrayAux
  }     

}
