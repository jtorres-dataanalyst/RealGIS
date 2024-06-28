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

  // Actualización de los formularios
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
    // Imprimir los nombres de las capas
    this.layers.forEach(layer => {
      console.log(`Capa: ${layer.title}`);
    });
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
      conditions.push(`idcredit LIKE '%${idcredit}%'`);
    }
    if (acreditado) {
      conditions.push(`acreditado = ${acreditado}`);
    }
    if (cedula) {
      conditions.push(`cedula LIKE '%${cedula}%'`);
    }

    const consulta = conditions.length > 0 ? conditions.join(' AND ') : '1=1';
    console.log(`Consulta: ${consulta}`);

    const prioritariosLayer = this.layers.find(layer => layer.title.toLowerCase().includes('puntos verificados pnm'));
    console.log(`Prioritarios Layer: ${prioritariosLayer?.title}`);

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
        console.error('Error en la consulta:', error);
        this.progressBar = false;
        this.noResults = true;
      });
    } else {
      console.error('No se encontró la capa "Puntos Verificados Pnm"');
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

  // Nueva función para remover una característica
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
}
