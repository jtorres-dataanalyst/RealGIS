import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSidenav } from '@angular/material/sidenav';
import { environment } from "../../../../environments/environment"
import { LoginService } from '../../services/login/login.service';
import { ModalWindowComponent } from '../modal-window/modal-window.component';
import { HomeComponent } from '../home/home.component';
import { MapService } from 'src/app/view/services/map.service';
import { MatSnackBar } from "@angular/material/snack-bar";
import { UserDashboardComponent } from '../user-dashboard/user-dashboard.component';
import { UserDashboardMinimalComponent } from '../user-dashboard-minimal/user-dashboard-minimal.component';



@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  @ViewChild('sidenav') sidenav: MatSidenav;

  projectEnvironment = environment;
  project: string = environment.project;
  version: string = environment.version;
  documentationUrl: string = environment.documentationUrl;
  resultsUrl: string = environment.resultsUrl;
  rejectedForms:number

  constructor(
    protected dialog: MatDialog,
    public loginService: LoginService,
    public homeComponent: HomeComponent,
    public mapService: MapService,
    private _snackBar: MatSnackBar,

  ) {
  }

  toggle() {
    this.rejectedForms = this.loginService.getNumberOfRejectedForms()
    this.sidenav.toggle();
    this.homeComponent.sidenavView = !this.homeComponent.sidenavView;
  }

  openUserManual() {
    window.open(this.documentationUrl, "_blank");
  }

  reload() {
    window.location.reload();
  }

  openSettingsLayer() {
    this.dialog.open(ModalWindowComponent, { autoFocus: false });
  }

  displayInitial360Message() {
    if (!this.mapService.currentScene) {
      this._snackBar.open("Seleccione un marcador en el mapa para activar la vista 360", " cerrar", {
        duration: 7000,
        horizontalPosition: "center",
        verticalPosition: "top",
        panelClass: 'custom-panel'
      });
    }
  }

  toggle360View() {
    if (this.homeComponent.activatedViewPanoramic) {
      this.homeComponent.changeViewMap();
    } else {
      this.displayInitial360Message()
      this.homeComponent.changeViewMixed();
    }
    this.toggle();
  }

  viewDashboard() {
    if (this.homeComponent.activatedViewMap) {
      this.homeComponent.activatedViewMap = false;
      this.homeComponent.activatedViewPanoramic = false;
      this.homeComponent.activatedViewDashboard = true;
    } else {
      this.homeComponent.activatedViewMap = true;
      this.homeComponent.activatedViewPanoramic = false;
      this.homeComponent.activatedViewDashboard = false;
    }
    this.toggle();
  }


  viewResults() {
    window.open(this.resultsUrl, "_blank")
  }


  viewMapPot() {

  }

  viewUserDashboard() {
    let component
    if (this.loginService.getUserRol() === 'Reconocedor' || this.loginService.getUserRol() === 'Calidad'){
      component =  UserDashboardComponent;
    } else if ( this.loginService.getUserRol() === 'Reconocedor campo'){
      component = UserDashboardMinimalComponent;
    }
   
    if (!document.getElementById('dashboardDialog')) {
      this.dialog.open(component, { id: 'dashboardDialog', autoFocus: false, hasBackdrop: false })
    } else {
      this.dialog.getDialogById('dashboardDialog').close()
    }

    this.sidenav.toggle()
  }
}
