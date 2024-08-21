import { Component, OnInit, AfterViewInit } from '@angular/core';
import { DemoService } from "../../services/demo.service";
import { HttpClient, HttpHeaders } from '@angular/common/http';
import * as L from 'leaflet';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

import { DbtablesService } from '../../../home/services/dbtables/dbtables.service';
import { ComponentType } from '@angular/cdk/portal';
import { MatDialog } from '@angular/material/dialog';

import { MapInfoCardComponent } from '../../../widgets/map-info-card/map-info-card.component'

const iconRetinaUrl = 'assets/marker-icon-2x.png';
const iconUrl = 'assets/marker-icon.png';
const shadowUrl = 'assets/marker-shadow.png';
const iconDefault = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [16, 26],
  iconAnchor: [10, 28],
  //popupAnchor: [1, -34],
  //tooltipAnchor: [16, -28],
  shadowSize: [30, 30]
});
L.Marker.prototype.options.icon = iconDefault;

@Component({
  selector: 'app-demo-view',
  templateUrl: './demo-view.component.html',
  styleUrl: './demo-view.component.css'
})
export class DemoViewComponent implements OnInit, AfterViewInit {
  tcForm: ComponentType<any> = MapInfoCardComponent;
  
  //coordGPSSystem: any = 'EPSG:4326';
  //coordOSMSystem: any = 'EPSG:3857';
  baseurl_wms: any;
  baseurl_wfs: any;
  marker: L.Layer;
  is_marker: boolean = false;

  private map = this.demoService.getMap();
  private initMat = this.demoService.getInit();

  private headers = new HttpHeaders({
    'Content-Type': 'application/json'
  })
  //.set('username', 'admin').set('password', 'geoserver');

  id: any;
  location: any;
  data: any[];
  arrayMuebles: any[] = [];

  constructor(
    protected demoService: DemoService,
    private http: HttpClient, private dbtablesService: DbtablesService, protected dialog: MatDialog) {
    //this.baseurl_wms = 'http://50.16.106.18:8080/geoserver/prueba_realasset/wms'; 
    //this.baseurl_wfs = 'http://50.16.106.18:8080/geoserver/prueba_realasset/wfs';
    //this.baseurl_wfs = 'http://50.16.106.18:8080/geoserver/ows?service=wfs&version=1.1.0'
    this.baseurl_wfs = 'https://www.realidad5.com/geoserver/ows?service=wfs&version=1.1.0'
  }

    // Loading base map and demo layer
  ngOnInit(): void {
    this.initializeMap();
  }

  ngAfterViewInit() {
    this.addLayers();
    //this.centerMap();
  }

  private initializeMap() {
    const baseMapURl = "http://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}" + (L.Browser.retina ? '@2x.png' : '.png') 
    this.map = L.map('map').setView([this.initMat.latitude, this.initMat.longitude], this.initMat.zomeLevel);
    L.tileLayer(baseMapURl).addTo(this.map);
    this.demoService.setMap(this.map);
  }

  private addLayers() {
    this.getDataLayer().subscribe(data =>{  
      var dataLayer = L.geoJSON(data, {
        // onEachFeature: function (f, l) {
        //   l.bindPopup('<pre>'+JSON.stringify(f.properties,null,' ').replace(/[\{\}"]/g,'')+'</pre>')
        // }
      })
      .on({
        click: (e) => {
          this.id = e.layer.feature.properties.predio_id;
          this.location = e.latlng;  
          this.loadData(this.id);
          this.map.setView(e.latlng, 16, {
              'animate': true
          })
          //console.log(e);
          if (this.is_marker){
            this.map.removeLayer(this.marker);
          } else{
            this.is_marker = true;
          }
          this.marker = L.circle(this.location, 30).addTo(this.map).setStyle({fillColor: 'red', color: 'red'});
          this.demoService.setLayer(this.marker);
          this.is_marker = true;
        }
      })
      .on({
        popupclose: (e) => {
          this.map.fitBounds(dataLayer.getBounds());
        }
      })
      .addTo(this.map)
      this.map.fitBounds(dataLayer.getBounds());
      this.demoService.setBounds(dataLayer.getBounds());
    })
  }

  // HttpClient API get() method => Fetch data layer
  getDataLayer(): Observable<any> {
    let headers = this.headers;
    return this.http.get<any>(this.baseurl_wfs + '&request=GetFeature&typeName=ubicacion_predio&outputFormat=application/json', {headers})
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  loadData(id: any){
    this.data = [];
    this.dbtablesService.selectPredios('predio_id', id).subscribe(data => {
      this.data.push(data[0]);
      this.dbtablesService.getPropietario(id).subscribe(data => {
        this.data.push(data);
        this.dbtablesService.getTipoInmueble(id).subscribe(data => {
          this.data.push(data);
          this.dbtablesService.getMueblesInmueble(id).subscribe(data => {
            this.data.push(data);
            this.viewTCForm(this.data);
          });
        });
      });
    })
  }  

  getPredio(id: any){
    this.dbtablesService.selectPredios('predio_id', id).subscribe( data =>{ 
      return data[0];
    })
  }

  getPropietario(id: any){
    this.dbtablesService.getPropietario(id).subscribe( data =>{
      return data;
    })
  }  

  getTipoInmueble(id: any){
    this.dbtablesService.getTipoInmueble(id).subscribe( data =>{
      return data;
    })
  }    

  getMueblesInmueble(id: any){
    this.dbtablesService.getMueblesInmueble(id).subscribe(data =>{
      return data;
    })
  }      

  // Error handling
  handleError(error: { error: { message: string; }; status: any; message: any; }) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      // Get client-side error
      errorMessage = error.error.message;
    } else {
      // Get server-side error
      errorMessage = `Codigo Error (API Geoserver): ${error.status}\nMessage: ${error.message}`;
    }
    window.alert(errorMessage);
    return throwError(errorMessage);
  }  
  
  viewTCForm(data: any[]){
    const mueblesPredio = data[3];
    const totalMuebles = mueblesPredio.reduce((accumulator: any, current: { cantidad_muebles: any; }) => accumulator + Number(current.cantidad_muebles), 0);
    //console.log(totalMuebles);

    const arrayPredio = {
      nombre: data[0].predio_nombre,
      propietario: data[1].propietario, 
      matricula: data[0].predio_matricula,
      avaluo: data[0].predio_valortotal,
      ano_avaluo: '2024',
      direccion: data[0].predio_direppal,
      tipo_inmueble: data[2].tipo_inmueble, 
      imagen: data[0].predio_imagen,
      total_muebles: totalMuebles,
      muebles: mueblesPredio      
    }
    //console.log(arrayPredio);
    this.openDialog('DialogTC', this.tcForm, { top: '200px', left: '150px' }, arrayPredio)
  }  

  openDialog(id: string, component: ComponentType<unknown>, position?: {}, data?, afterClosed?) {    
    if (document.getElementById(id)) {
      this.dialog.getDialogById(id).close();
    }
    this.dialog.open(component, { id: id, autoFocus: false, hasBackdrop: false, position: position, data: data }).afterClosed().subscribe(() => {
      //console.log('Form is open')
    });
  }   

}

