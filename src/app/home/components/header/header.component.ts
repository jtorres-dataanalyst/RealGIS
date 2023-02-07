import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { MapService } from '../../../view/services/map.service';
import { environment } from "../../../../environments/environment";
import { LoginService } from "../../services/login/login.service";
import { MatDialog } from "@angular/material/dialog";
import { ModalWindowComponent } from "../modal-window/modal-window.component";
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

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class HeaderComponent implements OnInit {
  projectEnvironment = environment;
  project: string = environment.project;
  version: string = environment.version;
  documentationUrl: string = environment.documentationUrl;
  actuallyCategory: any;
  actuallyLayer: any;
  actuallyform: any;
  userName: string;
  userLastname: string;
  rolUser: string;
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
  //Posiciones predefinidas para la apertura de los widgets
  position = {
    topRight: {top: '75px', right: '20px'},
    bottomRight: {bottom: '60px', right: '75px'},
    topLeft: {top: '75px', left: '20px'},
    bottomLeft: {bottom: '60px', left: '20px'},
    middleLeft:{ left:'20px'},
    top:{top: '75px'}
  };

  constructor(
    public mapService: MapService,
    public loginService: LoginService,
    protected dialog: MatDialog,
    protected panoramicService: PanoramicService,
    public homeComponent: HomeComponent,

  ) { }

  ngOnInit() { }

  reload() {
    window.location.reload();
  }

  openSettingsLayer() {
    this.dialog.open(ModalWindowComponent, { autoFocus: false });
  }

  changeCreateActive() {
    //verificar formulario activo
    if (this.panoramicService.getCreateActive())
      this.panoramicService.setCreateActive(false);
    else this.panoramicService.setCreateActive(true);
  }

  changeView360() {
    if (this.homeComponent.activatedViewPanoramic) {
      this.homeComponent.changeViewMap();
      document.getElementById("icon360").setAttribute("src", "assets/img/SVG/360Icon.svg");
      console.log("360 Inactivo");
    } else {
      this.homeComponent.changeViewMixed();
      document.getElementById("icon360").setAttribute("src", "assets/img/SVG/360ActiveIcon.svg");
      console.log("360 Activo");
    }

  }

  openDialog(id: string, component: ComponentType<unknown>, position?: {}) {
    if (!document.getElementById(id)) {
      this.dialog.open(component, { id: id, autoFocus: false, hasBackdrop: false, position: position });
    } else {
      this.dialog.getDialogById(id).close()
    }
  }

  openUserManual() {
    window.open(this.documentationUrl, "_blank");
  }

  viewDashboard() {
    if (this.homeComponent.activatedViewMap) {
      this.homeComponent.activatedViewMap = false;
      this.homeComponent.activatedViewPanoramic = false;
      this.homeComponent.activatedViewDashboard = true;
      document.getElementById("iconDashboard").setAttribute("src", "assets/img/SVG/geovisorIcon.svg");
      this.tooltipDashboard = "Geovisor";
    } else {
      this.homeComponent.activatedViewMap = true;
      this.homeComponent.activatedViewPanoramic = false;
      this.homeComponent.activatedViewDashboard = false;
      document.getElementById("iconDashboard").setAttribute("src", "assets/img/SVG/dashboardIcon.svg");
      this.tooltipDashboard = "Tablero de control";
    }
  }
}
