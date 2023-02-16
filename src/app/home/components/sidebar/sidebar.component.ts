import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSidenav } from '@angular/material/sidenav';
import { environment } from "../../../../environments/environment"
import { LoginService } from '../../services/login/login.service';
import { ModalWindowComponent } from '../modal-window/modal-window.component';
import { HomeComponent } from '../home/home.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @ViewChild('sidenav') sidenav: MatSidenav;

  projectEnvironment = environment;
  project: string = environment.project;
  version: string = environment.version;
  documentationUrl: string = environment.documentationUrl;

  constructor(protected dialog: MatDialog, public loginService: LoginService, public homeComponent: HomeComponent,) {
  }

  toggle() {
    this.sidenav.toggle();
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
}
