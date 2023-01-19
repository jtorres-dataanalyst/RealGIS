import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { MapService } from '../../../view/services/map.service';
import { environment } from "../../../../environments/environment";
import { LoginService } from "../../services/login/login.service";
import { MatDialog, MatDialogConfig } from "@angular/material/dialog";
import { ModalWindowComponent } from "../modal-window/modal-window.component";
import { PanoramicService } from "../../../view/services/panoramic.service";
import { HomeComponent } from "../home/home.component";
import { DomSanitizer } from '@angular/platform-browser';
import { MatIconRegistry } from '@angular/material/icon';
import { BasemapGalleryComponent } from "../../../widgets/basemap-gallery/basemap-gallery.component";
import { LayersListComponent } from "../../../widgets/layers-list/layers-list.component";
import { SearchComponent } from "../../../widgets/search/search.component";
import { SelectComponent } from "../../../widgets/select/select.component";
import { MeasurementComponent } from "../../../widgets/measurement/measurement.component";
import { AddLayerComponent } from "../../../widgets/add-layer/add-layer.component";
import { OverviewMapComponent } from 'src/app/widgets/overview-map/overview-map.component';
import { PrintComponent } from 'src/app/widgets/print/print.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})


export class HeaderComponent implements OnInit {

  project: string;
  ver: string;
  actuallyCategory: any;
  actuallyLayer: any;
  actuallyform: any;
  userName: string;
  userLastname: string;
  rolUser: string;
  divMap: ViewContainerRef;
  projectEnvironment = environment;
  pdfUrl = "https://drive.google.com/file/d/1a1nHHbRTxpW2emJ2EqGXbiKfciuRICR7/view?usp=sharing"
  tooltipDashboard = "Tablero de control";

  constructor(
    public mapService: MapService,
    public loginService: LoginService,
    protected dialog: MatDialog,
    protected panoramicService: PanoramicService,
    public homeComponent: HomeComponent,
    public iconRegistry: MatIconRegistry,
    public sanitizer: DomSanitizer,

  ) {

    this.ver = environment.version;
    this.project = environment.project;
    this.iconRegistry.addSvgIconInNamespace("widgets", "360", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/360Icon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "mapaBase", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/basemapIcon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "layers", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/layersIcon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "search", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/searchIcon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "select", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/selectIcon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "medir", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/medirIcon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "table", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/tableIcon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "addLayer", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/add_layer.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "expand", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/expandIcon.svg"));
    iconRegistry.addSvgIconInNamespace("widgets", "print", sanitizer.bypassSecurityTrustResourceUrl("assets/img/SVG/printIcon.svg"));

  }
  ngOnInit() {
  }

  reload() {
    window.location.reload();
  }

  openSettingsLayer() {
    const dialogConfig2 = new MatDialogConfig();
    dialogConfig2.autoFocus = false;
    this.dialog.open(ModalWindowComponent, dialogConfig2);
  }

  changeCreateActive() {
    //verificar formulario activo
    if (this.panoramicService.getCreateActive())
      this.panoramicService.setCreateActive(false);
    else this.panoramicService.setCreateActive(true);
  }

  changeview360() {
    if (this.homeComponent.activatedViewPanoramic) {
      this.homeComponent.changeViewMap();
      document.getElementById("icon360").setAttribute("src", "assets/img/SVG/360Icon.svg");
    } else {
      this.homeComponent.changeViewMixed();
      document.getElementById("icon360").setAttribute("src", "assets/img/SVG/360ActiveIcon.svg");
    }

  }

  changeBasemap() {
    if (!document.getElementById('DialogBasemapGallery')) {
      this.dialog.open(BasemapGalleryComponent, { id: 'DialogBasemapGallery', autoFocus: false });
    }
  }

  viewLayersList() {
    if (!document.getElementById('DialogLayersList')) {
      this.dialog.open(LayersListComponent, { id: 'DialogLayersList', autoFocus: false });
    }

  }

  viewSearch() {
    if (!document.getElementById('DialogSearch')) {
      this.dialog.open(SearchComponent, { id: 'DialogSearch', autoFocus: false, hasBackdrop: false });
    }

  }
  viewSelect() {
    if (!document.getElementById('DialogSelect')) {
      this.dialog.open(SelectComponent, { id: 'DialogSelect', autoFocus: false, hasBackdrop: false });
    }
  }

  viewMeasurement() {
    if (!document.getElementById('DialogMeasurement')) {
      this.dialog.open(MeasurementComponent, { id: 'DialogMeasurement', autoFocus: false, hasBackdrop: false });
    }
  }

  viewAddLayer() {
    if (!document.getElementById('DialogAddLayer')) {
      this.dialog.open(AddLayerComponent, { id: 'DialogAddLayer', autoFocus: false, hasBackdrop: false });
    }
  }

  viewOverviewMap() {
    if (!document.getElementById('DialogOverview')) {
      this.dialog.open(OverviewMapComponent, { id: 'DialogOverview', autoFocus: false, hasBackdrop: false });
    }
  }

  viewPrint(){
    if (!document.getElementById('DialogPrint')) {
      this.dialog.open(PrintComponent, { id: 'DialogPrint', autoFocus: false, hasBackdrop: false });
    }
  }

  openUserManual(){
    window.open(this.pdfUrl, "_blank");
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
