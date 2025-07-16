import { Component, OnInit, ViewChild, ElementRef, ViewContainerRef, NgZone } from '@angular/core';
import esriConfig from '@arcgis/core/config';
import MapView from '@arcgis/core/views/MapView';
import WebMap from '@arcgis/core/WebMap';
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
import { WidgetDirective } from "../../../widgets/directiva/directive-widget.directive";
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';
import Graphic from '@arcgis/core/Graphic';
import WMSLayer from "@arcgis/core/layers/WMSLayer.js";

@Component({
  selector: 'app-view-map',
  templateUrl: './map-view.component.html',
  styleUrls: ['./map-view.component.css'],
})

export class MapViewComponent implements OnInit {
  public view: any = null;
  measureLineActive = false;
  measurePolygonActive = false;
  idMap = environment.mapId;
  urlPortal = environment.portalUrl;
  view360 = environment.modules.view360;
  apiKey = environment.apiKeyArcGIS;
  mapReady: boolean = false;
  coordinates: any = {
    latitud: 0,
    longitud: 0
  };

  @ViewChild('map', { static: true }) private mapViewEl!: ElementRef;
  @ViewChild(WidgetDirective, { static: true }) private appDirectiveWidget!: WidgetDirective;
  @ViewChild('customPopup', { static: true }) private popupDiv!: ElementRef;
  graphicsLayer = new GraphicsLayer();
  lastMapPoint: Point | null = null;


  constructor(
    protected dialog: MatDialog,
    protected panoramicService: PanoramicService,
    private _snackBar: MatSnackBar,
    protected mapService: MapService,
    protected viewContainer: ViewContainerRef,
    private zone: NgZone
  ) {

  }

  ngOnInit(): void {
    this.chargeMap().then(() => {
      this.addWidgets();
      //this hides hotspot layer from the layer list
      const hotSpotLayer = this.view.map.allLayers.find(function (layer) {
        return layer.title.toLowerCase().includes('hotspot');
      });
      if (hotSpotLayer){
        hotSpotLayer.listMode = 'hide'
      }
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
      }
    });

    const viewMap = new MapView({
      container: container,
      map: webmap,
    });

    viewMap.on('pointer-move', function (event) {
      const point: Point = viewMap.toMap({
        x: event.x,
        y: event.y,
      });
      document.getElementById('coordenadas').innerHTML =
        point.latitude.toFixed(5) + ' , ' + point.longitude.toFixed(5);
    });

    viewMap.container.addEventListener('contextmenu', (event: MouseEvent) => {
      event.preventDefault();
      this.zone.run(() => this.showCustomPopup(event));
    });

    // Cerrar popup con clic izquierdo
    //viewMap.on('click', () => this.hideCustomPopup());

    window.addEventListener('resize', () => {
      if (this.lastMapPoint) this.updatePopupPosition(this.lastMapPoint);
    });

    viewMap.watch('extent', () => {
      if (this.lastMapPoint) this.updatePopupPosition(this.lastMapPoint);
    });    

    this.view = viewMap;
    this.mapService.setViewMap(this.view);
    this.view.ui.remove('zoom');
    return this.view.when();
  }

  addWidgets() {
    new ScaleBar({
      view: this.view,
      container: 'scaleBar',
      unit: 'metric',
    });
  
    this.appDirectiveWidget = new WidgetDirective(this.viewContainer);
    const elementDom = this.appDirectiveWidget.viewContainerRef.createComponent(HomeBarComponent);
    this.view.ui.add(elementDom.location.nativeElement, 'bottom-right');
    this.view.popup.dockEnabled = true;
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

  showCustomPopup(event: MouseEvent): void {
    //const screenPoint = { x: event.clientX, y: event.clientY };
    const rect = this.view.container.getBoundingClientRect();
    const screenPoint = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
    
    const mapPoint = this.view.toMap(screenPoint) as Point;
    this.lastMapPoint = mapPoint;

    this.addMarker(mapPoint);
    this.updatePopupPosition(mapPoint);

    const popup = this.popupDiv.nativeElement as HTMLDivElement;
    //popup.style.left = `${screenPoint.x + 10}px`;
    //popup.style.top = `${screenPoint.y + 10}px`;
    
    this.coordinates.latitud = mapPoint.latitude.toFixed(4);
    this.coordinates.longitud = mapPoint.longitude.toFixed(4);
    
    popup.style.display = 'block';

    // popup.innerHTML = `

    //   <div class="popup-header">
    //     <div class="popup-title">Ubicación</div>
    //     <span class="close-btn" id="closePopup">&times;</span>
    //   </div>
    //   <div class="popup-content">
    //     <b>Latitud:</b> ${mapPoint.latitude.toFixed(4)} <br> 
    //     <b>Longitud:</b> ${mapPoint.longitude.toFixed(4)}
    //   </div>    
    // `;

    // Cerrar popup desde botón interno
    setTimeout(() => {
      const closeBtn = document.getElementById('closePopup');
      closeBtn?.addEventListener('click', () => this.hideCustomPopup());
    });
  }

  updatePopupPosition(mapPoint: Point): void {
    const screenPoint = this.view.toScreen(mapPoint);
    const popup = this.popupDiv.nativeElement as HTMLDivElement;
  
    popup.style.left = `${screenPoint.x + 10}px`;
    popup.style.top = `${screenPoint.y - 20}px`;
  }  

  addMarker(point: Point): void {
    // Limpia marcadores anteriores
    this.view.graphics.removeAll();

    const markerSymbol = new SimpleMarkerSymbol({
      color: '#216e4d',
      size: 8,
      outline: {
        color: '#00ffff',
        width: 1
      }
    });

    const pointGraphic = new Graphic({
      geometry: point,
      symbol: markerSymbol
    });

    this.view.graphics.add(pointGraphic);
  }

  hideCustomPopup(): void {
    const popup = this.popupDiv.nativeElement as HTMLDivElement;
    popup.style.display = 'none';
    this.view.graphics.removeAll();
  }
  
}
