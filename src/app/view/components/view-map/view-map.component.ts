import { Component, OnInit, ViewChild, ElementRef, ViewContainerRef } from '@angular/core';
import esriConfig from '@arcgis/core/config';
import MapView from '@arcgis/core/views/MapView';
import WebMap from '@arcgis/core/WebMap';
import Measurement from '@arcgis/core/widgets/Measurement';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ModalWorkspaceComponent } from '../../../home/components/modal-workspace/modal-workspace.component';
import { PanoramicService } from '../../services/panoramic.service';
import { MapService } from '../../services/map.service';
import { FilterComponent } from '../../../home/components/filter/filter.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import Point from '@arcgis/core/geometry/Point';
import ScaleBar from '@arcgis/core/widgets/ScaleBar';
import { environment } from "../../../../environments/environment";
import { HomeBarComponent } from "../../../widgets/home-bar/home-bar.component";
import { WidgetDirective } from "./../../../widgets/directiva/directive-widget.directive";
import Legend from "@arcgis/core/widgets/Legend";
import Expand from "@arcgis/core/widgets/Expand";

@Component({
  selector: 'app-view-map',
  templateUrl: './view-map.component.html',
  styleUrls: ['./view-map.component.css'],
})

export class ViewMapComponent implements OnInit {
  public view: any = null;
  measureLineActive = false;
  measurePolygonActive = false;
  idMap = environment.mapId;
  urlPortal = environment.portalUrl;
  view360 = environment.modules.view360;
  apiKey = environment.apiKeyArcGIS;
  measurementWidget = new Measurement();
  mapReady: boolean = false;
  @ViewChild('map', { static: true }) private mapViewEl!: ElementRef;
  @ViewChild(WidgetDirective, { static: true }) private appDirectiveWidget!: WidgetDirective;


  constructor(
    protected dialog: MatDialog,
    protected panoramicService: PanoramicService,
    private _snackBar: MatSnackBar,
    protected mapService: MapService,
    protected viewContainer: ViewContainerRef
  ) {

  }

  ngOnInit(): void {
    this.chargeMap().then(() => {
      this.addWidgets();
      //Ocultar hotSpot de la lista de layers
      this.view.map.layers.items.map(item => {
        if (item.title.includes("HotSpot")) {
          item.listMode = "hide"
        }
      });
    });
  }


  ngOnDestroy() {
    document.getElementById('coordenadas').innerHTML = '';
    document.getElementById("scaleBar").innerHTML = '';
  }

  chargeMap(): Promise<any> {
    const container = this.mapViewEl.nativeElement;
    esriConfig.portalUrl = this.urlPortal;

    const webmap = new WebMap({
      portalItem: {
        id: this.idMap,
      },
    });

    const viewMap = new MapView({
      map: webmap,
      container: container,
    });

    viewMap.on('pointer-move', function (event) {
      const point: Point = viewMap.toMap({
        x: event.x,
        y: event.y,
      });
      document.getElementById('coordenadas').innerHTML =
        point.latitude.toFixed(5) + ' , ' + point.longitude.toFixed(5);
    });
    this.view = viewMap;
    this.mapService.setViewMap(this.view);
    return this.view.when();

  }

  addWidgets() {
    

    let legend = new Legend({
      container: document.createElement("div"),
      view: this.view,
    });

    const bgExpand = new Expand({
      expandIconClass: "esri-icon-legend",
      view: this.view,
      content: legend,
      expandTooltip: "Expandir leyenda"
    });

    this.view.ui.remove('zoom');
    let scaleBar = new ScaleBar({
      view: this.view,
      container: 'scaleBar',
      unit: 'metric',
    });
    this.measurementWidget.view = this.view;
    this.measurementWidget.areaUnit = 'metric';
    this.view.ui.add(bgExpand, 'top-right');
    // this.view.ui.add('measureButtons', 'top-right');
    // this.view.ui.add('toolsButtons', 'top-left');
    this.appDirectiveWidget = new WidgetDirective(this.viewContainer);
    const elementDom = this.appDirectiveWidget.viewContainerRef.createComponent(HomeBarComponent);
    this.view.ui.add(elementDom.location.nativeElement, 'bottom-right');
    this.view.ui.add(this.measurementWidget, 'bottom-right');
    this.view.popup.dockEnabled = true;
  }

  measureChange(type) {
    switch (type) {
      case 'area':
        if (this.measurePolygonActive) {
          this.measurePolygonActive = false;
          this.measureClear();
        } else {
          this.measurePolygonActive = true;
          this.measureLineActive = false;
          this.measurementWidget.activeTool = type;
        }
        break;
      case 'distance':
        if (this.measureLineActive) {
          this.measureLineActive = false;
          this.measureClear();
        } else {
          this.measurePolygonActive = false;
          this.measureLineActive = true;
          this.measurementWidget.activeTool = type;
        }
        break;
    }
  }

  measureClear() {
    this.measurePolygonActive = false;
    this.measureLineActive = false;
    this.measurementWidget.clear();
  }

  openWorkspace() {
    this.dialog.open(ModalWorkspaceComponent, { data: {} });
  }

  openFilter() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = false;
    dialogConfig.closeOnNavigation = false;
    if (this.panoramicService.getPanoramic()) {
      this.dialog.open(FilterComponent, dialogConfig);
    } else {
      this._snackBar.open('Active la vista mixta para buscar activos', '', {
        duration: 1000,
        horizontalPosition: 'center',
        verticalPosition: 'top',
      });
    }
  }
}
