import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MapService } from "../../view/services/map.service";
import { environment } from "../../../environments/environment";
import { ModalComponent } from 'src/app/home/components/modal/modal.component';
import { MatDialog } from '@angular/material/dialog';
import { ComponentType } from '@angular/cdk/portal';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit, OnDestroy {
  modal: ComponentType<any> = ModalComponent;
  isMinimized: boolean = false;

  sqlForm = new FormGroup({
    capa: new FormControl('', Validators.required) as any,
    atributo: new FormControl('', Validators.required) as any,
    condicion: new FormControl('', Validators.required) as any,
    valor: new FormControl('', Validators.required) as any,
  });

  nicForm = new FormGroup({
    nic: new FormControl('')
  });

  catastralForm = new FormGroup({
    codigo_ant: new FormControl(''),
    codigo: new FormControl(''),
    matricula: new FormControl('')
  });

  viewNic= environment.modules.searchNic
  viewCatastral = environment.modules.searchCatastral;
  layers: any;
  layerControl = new FormControl('');
  selectForm = 1;
  progressBar = false;
  noResults = false;
  searchResults: any[] = [];
  searchResultsNic: any[] = [];
  highlightItem: any;
  validCatastral = false;
  map = this.mapService.getMap();

  constructor(protected mapService: MapService, protected dialog: MatDialog) { }

  ngOnInit(): void {
    const allLayers = this.map.allLayers;
    this.layers = this.filterLayers(allLayers['items'])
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
    let consulta = "";

    switch (this.selectForm) {
      case 0:
        const layerCaptura = this.layers.find(function (layer) {
          return layer.title.toLowerCase().includes('captura');
        });

        consulta = `formulario_captura_scene = '${this.nicForm.value.nic}' AND formulario_id =${environment.formId}`
        layerCaptura.sublayers.items[0].queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta,
        }).then((response_nic) => {
          this.progressBar = false;
          if (response_nic.features.length != 0) {
            this.searchResultsNic = response_nic.features;
            this.noResults = this.searchResultsNic.length === 0;
          } else {
            this.noResults = true;
          }
        });
        break

      case 1:
        const { atributo } = this.sqlForm.value;
        const searchValue = this.sqlForm.value.valor.toLowerCase();
        const fieldName = atributo.type === 'string'
          ? `Lower(${atributo.name}) ${this.sqlForm.value.condicion}`
          : `${atributo.name} ${this.sqlForm.value.condicion}`;

        consulta = searchValue && fieldName
          ? `${fieldName} ${this.sqlForm.value.condicion == 'like' ? `'%${searchValue}%'` : `'${searchValue}'`}`
          : '';

        this.sqlForm.value.capa.queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta || "1=1",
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
        });

        break

      case 2:
        consulta = `${Object.keys(this.catastralForm.value)[0]} = '${Object.values(this.catastralForm.value)[0]}'`;

        this.layers.forEach(layer => {
          if (layer.title.includes("Terreno") || layer.title.includes("Predio")) {
            layer.queryFeatures({
              returnGeometry: true,
              outFields: ["*"],
              where: consulta,
              start: 0,
              num: 1000
            }).then((response) => {
              if (response.features.length != 0) {
                this.searchResults = response.features;
                this.noResults = false;
              } else {
                this.noResults = true;
              }
              this.progressBar = false;
            })
          }
        });
        break
    }
  }

  inputForm(event) {
    if (event.target.value != "") {
      this.validCatastral = true;
      Object.keys(this.catastralForm.controls).forEach(element => {
        if (element != event.target.attributes[3].nodeValue) {
          this.catastralForm.controls[element].disable();
        }
      });
    } else {
      this.validCatastral = false;
      Object.keys(this.catastralForm.controls).forEach(element => {
        this.catastralForm.controls[element].enable();
      });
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

    popup.visible ? popup.close() : null
    viewMap.whenLayerView(layer).then(layerView => {
      this.highlightItem ? this.highlightItem.remove() : null
      this.highlightItem = layerView.highlight(feature)
    });
  }

  clear() {
    this.searchResults = [];
    this.searchResultsNic = [];
    this.progressBar = false;
    this.validCatastral = false;
    this.noResults = false;
    this.nicForm.setValue({ nic: "" });
    this.sqlForm.setValue({ capa: "", atributo: "", condicion: "", valor: "" });
    this.catastralForm.setValue({ codigo_ant: "", codigo: "", matricula: "" });
    Object.keys(this.catastralForm.controls).forEach(element => {
      this.catastralForm.controls[element].enable();
    });
    if (this.highlightItem) {
      this.highlightItem.remove()
    }

  }

  removeFeature(feature) {
    this.searchResults = this.searchResults.filter(item => item !== feature)
    this.searchResultsNic = this.searchResultsNic.filter(item => item !== feature)

  }

  // filtra la capa de HotSpot para que no salga en la busqueda
  filterLayers(layers) {
    let filteredLayers = layers.filter(item => {
      return !item.title.toLowerCase().includes("spot") && (item.type === 'feature' || item.type ==='map-image')
    })
    return filteredLayers
  }

  editForm(foundNic) {
    this.dialog.open(this.modal, { autoFocus: false, hasBackdrop: false, data: foundNic.attributes })
  }
}
