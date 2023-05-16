import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { AssetService } from 'src/app/home/services/forms/form-cap.service';
import { LoginService } from 'src/app/home/services/login/login.service';
import { environment } from 'src/environments/environment';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Asset } from '../../entities/assets/asset';
import { MapService } from 'src/app/view/services/map.service';
import { ModalComponent } from '../modal/modal.component';
import { ComponentType } from '@angular/cdk/portal';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
})
export class UserDashboardComponent implements AfterViewInit {
  chartData = [
    { name: "Creado", value: 0 },
    { name: "Aprobado", value: 0 },
    { name: "Rechazado", value: 0 },
    { name: "Corregido", value: 0 },
  ];
  userRole = this.loginService.getUserRol()
  modal: ComponentType<any> = ModalComponent;
  myForms: any[];
  filteredForms = new MatTableDataSource([]);
  showList: boolean = false;
  columnsToDisplay: string[] = ['formulario_captura_scene', 'formulario_captura_estado_captura', 'zoomTo', 'qualityAssessment', 'edit'];
  currentView: string;
  filterDictionary = new Map<string, string>()
  selectedElement: any
  //this is the formularios layer in map, it is defined in onNgInit
  formsLayer: any
  highlightItem: any;

  @ViewChild('input') filterInput;

  @ViewChild(MatPaginator, { static: false })
  set paginator(paginator: MatPaginator) {
    this.filteredForms.paginator = paginator;
  }

  @ViewChild(MatSort, { static: false })
  set sort(sort: MatSort) {
    this.filteredForms.sort = sort;
  }

  constructor(
    private assetService: AssetService,
    private loginService: LoginService,
    private mapService: MapService,
    protected dialog: MatDialog) { }

  async ngAfterViewInit() {
    // const datsuser = await this.assetService.getActivesByUserId({usuario_realgisIdF: this.loginService.getuserId()}).toPromise()
    // console.log(datsuser)
    const data = await this.assetService.getAllActives().toPromise();
    this.myForms = data.filter(e => e.usuario_realgisid === this.loginService.getuserId() && e.formulario_id === environment.formId)
    this.filteredForms.data = this.myForms;

    //override filter predicate, default behavior uses all fields to filter, here we will only search by NIC and Estado
    this.filteredForms.filterPredicate = function (record, filter) {
      let isMatch = false;
      var map = new Map(JSON.parse(filter));

      for (let [key, value] of map) {
        isMatch = (value == "") || (record[key as keyof Asset].includes(value));
        if (!isMatch) return false;
      }
      return isMatch;
    }

    this.myForms.forEach(e => {
      let stateName;

      if (this.userRole === 'Reconocedor') {
        stateName = e.formulario_captura_apro_digital;
      } else if (this.userRole === 'Reconocedor campo') {
        stateName = e.formulario_captura_apro_campo;
      }

      const index = this.chartData.findIndex((item) => item.name === stateName);

      this.chartData[index].value++;
    })


    //this looks for the layer based on name.
    const map = this.mapService.getMap();
    this.formsLayer = map.allLayers.find(function (layer) {
      return layer.title.toLowerCase().includes('captura');
    })
  }

  private setTableFilter() {
    let jsonString = JSON.stringify(Array.from(this.filterDictionary.entries()));
    this.filteredForms.filter = jsonString;
  }

  applyFilter(event, filterName: string) {
    let filterValue: string;

    if (filterName === "formulario_captura_scene") {
      filterValue = (event.target as HTMLInputElement).value;
    } else {
      filterValue = event.name;
      this.currentView = filterValue;
    }

    this.filterDictionary.set(filterName, filterValue);
    this.setTableFilter();

    if (this.filteredForms.paginator) {
      this.filteredForms.paginator.firstPage();
    }
  }

  displayListClick() {
    this.showList = !this.showList
  }

  clearInput() {
    this.filterDictionary.set('formulario_captura_scene', '')
    this.filterInput.nativeElement.value = '';
    this.setTableFilter();
  }

  reEstablish() {
    this.filterDictionary.set('formulario_captura_estado_captura', '')
    this.currentView = '';
    this.setTableFilter();
  }

  // this function prevents the user to type a letter on myNic input
  onKeyDown(event: KeyboardEvent) {
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }

  //zoom to the selected form
  zoomTo(formulario_captura_id) {
    const consulta = `formulario_captura_id = ${formulario_captura_id}`
    const mapView = this.mapService.getViewMap();

    mapView.whenLayerView(this.formsLayer).then(layerView => {

      this.formsLayer.sublayers.items[0].queryFeatures({
        returnGeometry: true,
        outFields: ["*"],
        where: consulta,
      }).then(result => {
        this.highlightItem?.remove();
        this.highlightItem = layerView.highlight(result.features);
        mapView.goTo(result.features);
        mapView.zoom = 18;
      })
    });
  }
  //open the modal 
  editForm(formulario_captura_scene) {
    const data = { formulario_captura_scene: formulario_captura_scene }
    this.dialog.open(this.modal, { autoFocus: false, hasBackdrop: false, data: data })
  }
}
