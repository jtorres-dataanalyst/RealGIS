import { Component, ViewChild, AfterViewInit, ViewChildren, QueryList, OnDestroy } from '@angular/core';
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
import { FormCapRowService } from '../../services/forms/form-cap-row.service';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-user-dashboard-minimal',
  templateUrl: './user-dashboard-minimal.component.html',
  styleUrls: ['./user-dashboard-minimal.component.css']
})
export class UserDashboardMinimalComponent implements AfterViewInit, OnDestroy {
  private eventSubscription: Subscription;

  isMinimized: boolean = false;
  listData = {
    Creado: 0,
    Aprobado: 0,
    Por_Corregir: 0,
    Corregido: 0
  }

  categories = Object.keys(this.listData)
  userRole = this.loginService.getUserRol()
  userId = this.loginService.getuserId();
  modal: ComponentType<any> = ModalComponent;
  myForms: any[];
  filteredForms = new MatTableDataSource([]);
  dataForm = new MatTableDataSource([]);
  showList: boolean = false;
  showFormData: boolean = false;
  showTabularData: boolean = false;
  columnsToDisplay: string[] = ['formulario_captura_scene', 'zoomTo', 'qualityAssessment', 'edit'];
  excludedFields = ['28', '55']; //hardCoded
  columnsToDisplayQA: string[] = ['formulario_campo_nombre', 'formulario_captura_campo_aprobado', 'formulario_captura_campo_valor', 'observaciones'];
  onSiteFields = ['29', '33', '42', '43', '44', '45', '46', '47', '48', '49', '56', '57', '58', '59', '60', '63']; //hardCoded
  currentView: string;
  filterDictionary = new Map<string, string>()
  selectedElement: any
  selectedNic: string
  //this is the formularios layer in map, it is defined in onNgInit
  formsLayer: any
  highlightItem: any;
  paginators: QueryList<MatPaginator>

  dialogClosed: boolean = false;
  showDashboard: boolean = true;

  @ViewChild('input') filterInput;

  @ViewChildren(MatPaginator)

  set paginator(queryList: QueryList<MatPaginator>) {
    this.paginators = queryList
    this.filteredForms.paginator = this.paginators.toArray()[0]
  }

  @ViewChild(MatSort, { static: false })
  set sort(sort: MatSort) {
    this.filteredForms.sort = sort;
  }

  constructor(
    private assetService: AssetService,
    private loginService: LoginService,
    private mapService: MapService,
    protected dialog: MatDialog,
    protected formCapRowService: FormCapRowService) {

  }

  ngOnDestroy() {
    this.highlightItem?.remove()
  }

  onCloseEdit() {
    this.highlightItem?.remove()
  }

  onMinimize() {
    this.isMinimized = true;
  }
  onMaximize() {
    this.isMinimized = false;
  }
  async ngAfterViewInit() {
    const data = await this.assetService.getAllActives().toPromise();

    // const userData = await this.assetService.getActivesByUserId({usuario_realgisIdF: this.userId}).toPromise();
    this.myForms = data.filter(e => e.formulario_id === environment.formId && e.formulario_captura_usu_campo === this.userId);

    // this is used to change the word 'Rechazado' as it generates conflict with people
    this.myForms.map(form =>{
      if (form.formulario_captura_apro_campo === 'Rechazado'){
        form.formulario_captura_apro_campo = 'Por_Corregir'
      }
    })

    this.filteredForms.data = this.myForms;
    const numberOfRejecteds = this.myForms.filter(e => e.formulario_captura_apro_campo === 'Por_Corregir');
    this.loginService.setNumberOfRejectedForms(numberOfRejecteds.length)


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

      // const index = this.chartData.findIndex((item) => item.name === stateName);

      this.listData[stateName]++;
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

  openPicture(url) {
    window.open(url)
  }

  clearInput() {
    this.filterDictionary.set('formulario_captura_scene', '')
    this.filterInput.nativeElement.value = '';
    this.setTableFilter();
  }

  reEstablish() {
    this.filterDictionary.set('formulario_captura_apro_digital', '')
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
    this.dialog.open(this.modal, { autoFocus: false, hasBackdrop: false, data: data });

    this.eventSubscription = this.mapService.customEvent$.subscribe(() => {
      this.onCloseEdit();
      this.unsubscribeFromEvent();
    });
  }

  filterFields(fields) {

    const filterPredicateA = (field) => {
      return !this.onSiteFields.includes(field.formulario_campo_id) && !this.excludedFields.includes(field.formulario_campo_id) && field.formulario_captura_campo_aprobado === false;
    }
    const filterPredicateB = (field) => {
      return this.onSiteFields.includes(field.formulario_campo_id) && !this.excludedFields.includes(field.formulario_campo_id) && field.formulario_captura_campo_aprobado === false;
    }

    const filterPredicateC = (field) => {
      return !this.excludedFields.includes(field.formulario_campo_id) && field.formulario_captura_campo_aprobado === false;
    }
    const filteredFieldsA = fields.filter(filterPredicateA);
    const filteredFieldsB = fields.filter(filterPredicateB);
    const filteredFieldsC = fields.filter(filterPredicateC)

    return [filteredFieldsA, filteredFieldsB, filteredFieldsC];
  }

  async openQA(formulario_captura_id, formulario_captura_scene, fullCampo) {

    const data = await this.formCapRowService.getFormularioCapturaCampoByFormId({ formulario_captura_id: formulario_captura_id }).toPromise();
    let filteredFields;
  
    if (fullCampo === true) {
      
      filteredFields = this.filterFields(data['SDTformulario_captura_campo'])[1] // this sets the qa to show only onSite fields
    } else {
      filteredFields = this.filterFields(data['SDTformulario_captura_campo'])[2] // this shows everything not approved
    }

    // usar condicional para mostrar todo cuando es de campo 
    ///const filteredFields = this.filterFields(data['SDTformulario_captura_campo'])[1] // this sets the qa to show only onSite fields
    this.dataForm.data = filteredFields;

    this.dataForm.paginator = this.paginators.toArray()[1];
    this.showList = !this.showList;
    this.showFormData = !this.showFormData;
    this.selectedNic = formulario_captura_scene;

  }
  backToList() {
    this.showFormData = !this.showFormData;
    this.showList = !this.showList;

  }

  private unsubscribeFromEvent() {

    if (this.eventSubscription) {
      this.eventSubscription.unsubscribe();
      this.eventSubscription = null;
    }
  }

  selectCategory(category, filterName) {
    this.showDashboard = false;
    this.showList = true;

    this.filterDictionary.set(filterName, category);
    this.setTableFilter();

    this.currentView = category;

    if (this.filteredForms.paginator) {
      this.filteredForms.paginator.firstPage();
    }

  }

  goBack() {
    this.showDashboard = true;
    this.showList = false;
  }

  round(number) {
    return Math.round(number)
  }
}

