import { Component, ViewContainerRef, EventEmitter, Output } from '@angular/core';
import { MapService } from '../../../view/services/map.service';
import { environment } from "../../../../environments/environment";
import { LoginService } from "../../services/login/login.service";
import { MatDialog } from "@angular/material/dialog";
import { PanoramicService } from "../../../view/services/panoramic.service";
import { HomeComponent } from "../home/home.component";
import { BasemapGalleryComponent } from "../../../widgets/basemap-gallery/basemap-gallery.component";
import { LayersListComponent } from "../../../widgets/layers-list/layers-list.component";
import { SearchComponent } from "../../../widgets/search/search.component";
import { SelectComponent } from "../../../widgets/select/select.component";
import { MeasurementComponent } from "../../../widgets/measurement/measurement.component";
import { AddLayerComponent } from "../../../widgets/add-layer/add-layer.component";
import { OverviewMapComponent } from 'src/app/widgets/overview-map/overview-map.component';
import { PrintComponent } from 'src/app/widgets/print/print.component';
import { ComponentType } from '@angular/cdk/portal';
import { ModalComponent } from '../modal/modal.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdmonViewComponent } from '../admon-view/admon-view.component';
import { TableReportComponent } from '../table-report/table-report.component';
import Legend from "@arcgis/core/widgets/Legend";
import { DownloadBdComponent } from 'src/app/widgets/download-bd/download-bd.component';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class HeaderComponent {
  @Output() sidenavOpen = new EventEmitter();;

  legendView: boolean = false;
  projectEnvironment = environment;
  currentCategory: any;
  currentLayer: any;
  currentForm: any;
  divMap: ViewContainerRef;
  tooltipDashboard = "Tablero de control";
  baseMapGallery: ComponentType<any> = BasemapGalleryComponent;
  layerList: ComponentType<any> = LayersListComponent;
  search: ComponentType<any> = SearchComponent;
  select: ComponentType<any> = SelectComponent;
  measurement: ComponentType<any> = MeasurementComponent;
  addLayer: ComponentType<any> = AddLayerComponent;
  overView: ComponentType<any> = OverviewMapComponent;
  print: ComponentType<any> = PrintComponent;
  modal: ComponentType<any> = ModalComponent;
  tableReport: ComponentType<any> = TableReportComponent;
  admonView: ComponentType<any> = AdmonViewComponent;
  downloadBd: ComponentType<any> = DownloadBdComponent;
  isDialogOpened: boolean = false;
  listeningClick: boolean = false;
  eventoClick:any
  //Posiciones predefinidas para la apertura de los widgets
  position = {
    topRight: { top: '75px', right: '60px' },
    bottomRight: { bottom: '60px', right: '110px' },
    topLeft: { top: '75px', left: '20px' },
    bottomLeft: { bottom: '60px', left: '20px' },
    middleLeft: { left: '20px' },
    top: { top: '75px' }
  };

  constructor(
    private _snackBar: MatSnackBar,
    public mapService: MapService,
    public loginService: LoginService,
    protected dialog: MatDialog,
    protected panoramicService: PanoramicService,
    public homeComponent: HomeComponent,
  ) { }
  toggleSidenav() {
    this.sidenavOpen.emit();
  }

  descargarArchivo(tipo: string) {
    const downloadComponent = new DownloadBdComponent(this.mapService);
    downloadComponent.descargarArchivo(tipo);
  }

  getPrediosLayer() {
    const view = this.mapService.getViewMap();
    const foundLayer = view.map.allLayers.find(function (layer) {
      return layer.title.toLowerCase().includes('predios') && layer.type === 'feature';
    });
    return foundLayer
  }

  changeCreateActive() {
    this.listeningClick = !this.listeningClick;
    if (!this.listeningClick) {
      this.eventoClick.remove()
      return
    }
    const layer = this.getPrediosLayer()
    //@ts-ignore
    layer.outFields = ["*"];
    const view = this.mapService.getViewMap();
    // this adds the event click on predios layer
    this.eventoClick = view.on('click', (event) => {
      view.hitTest(event, { include: layer }).then((response) => {

        if (response.results.length) {
          //@ts-ignore        
          const graphic = response.results[0].graphic;
          const mapPoint = { lat: response.results[0].mapPoint.latitude, lon: response.results[0].mapPoint.longitude };
          this.openDialog('ModalForm', this.modal, this.position['middleLeft'], { graphic, mapPoint }, true);
          this.listeningClick = false;
          this.isDialogOpened = true;

        } else {
          this._snackBar.open('Seleccione un elemento valido sobre el mapa', '', {
            duration: 2000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
          });
        }
      });
      this.eventoClick.remove();
    });
  }
  // data and afterClosed are optional parameters used to handle the open and close events of modalComponent
  openDialog(id: string, component: ComponentType<unknown>, position?: {}, data?, afterClosed?) {
    if (!document.getElementById(id)) {
      this.dialog.open(component, { id: id, autoFocus: false, hasBackdrop: false, position: position, data: data }).afterClosed().subscribe(() => {
        if (afterClosed) {
          this.isDialogOpened = false;
        }
      });
    } else {
      this.dialog.getDialogById(id).close()
    }
  }

  toggleLegend() {
    const view = this.mapService.getViewMap()

    let legend = new Legend({
      container: document.createElement("div"),
      view: view,
      id: 'leyenda'
    });
    if (this.legendView) {
      view.ui.remove('leyenda');
      this.legendView = false;
    } else {
      view.ui.add(legend, 'top-right');
      this.legendView = true;
    }
  }
}
