import { Component, OnInit, QueryList, ViewChild, ViewChildren, OnDestroy } from '@angular/core';
import { AssetService } from '../../services/forms/form-cap.service';
import { FormCapRowService } from '../../services/forms/form-cap-row.service';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { environment } from 'src/environments/environment';
import { FormControl, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatStepper } from '@angular/material/stepper';
import { MapService } from 'src/app/view/services/map.service';
import { SelectionModel } from '@angular/cdk/collections';
import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-table-report',
  templateUrl: './table-report.component.html',
  styleUrls: ['./table-report.component.css'],
})
export class TableReportComponent implements OnInit, OnDestroy {
  isMinimized: boolean = false;

  list: any[]; // all the forms inside db
  unitsList: any[];
  filteredList: any[] = [];

  // Pagination variables
  pageSize = 3;
  pageIndex = 0;

  //message to show when filter returns nothing
  emptySearchMessage: string;

  //show or hide digital and field data
  showDigitalData: boolean = false;
  showOnSiteData: boolean = false;
  showUnitsData: boolean = false;
  showFieldData: boolean = false;

  //this specifies the colums to display in tables
  columnsToDisplay = ['select', 'formulario_campo_nombre', 'formulario_captura_campo_valor', 'formulario_captura_campo_capturaencampo', 'observaciones'];
  columnsToDisplayUnits = ['formulario_campo_nombre', 'formulario_captura_campo_valor'];
  digitalSelection = new SelectionModel(true, []);
  onSiteSelection = new SelectionModel(true, []);

  formDigitalData = new MatTableDataSource([]);
  formOnSiteData = new MatTableDataSource([]);
  unitsArray: any[] = [];
  formUnitsData = new MatTableDataSource([]);

  @ViewChild('stepper') stepper: MatStepper;
  @ViewChildren(MatPaginator) paginator = new QueryList<MatPaginator>();

  //this is the formularios layer in map, it is defined in onNgInit
  formsLayer: any;
  highlightItem: any;

  // this specifies which fields should be displayed on each section of qa module
  excludedFields = ['28', '55']; //hardCoded
  onSiteFields = ['29', '33', '42', '43', '44', '45', '46', '47', '48', '49', '56', '57', '58', '59', '60', '63']; //hardCoded
  observation = new FormGroup({});

  estado_calidad: string = 'Inconcluso'
  // accesToken: any

  showFinalButton: boolean = false;
  digitalFinished: boolean = false;
  onSiteFinished: boolean = false;

  isFormReseted: boolean = false;

  constructor(
    protected assetService: AssetService,
    protected assetDataService: FormCapRowService,
    protected mapService: MapService,
    protected loginService: LoginService,
  ) { }
  ngOnDestroy() {
    this.highlightItem?.remove();
  }

  onMinimize() {
    this.isMinimized = true;
  }
  onMaximize() {
    this.isMinimized = false;
  }

  async ngOnInit() {

    const data = await this.assetService.getAllActives().toPromise();
    this.list = data.filter(
      element => element.formulario_id === environment.formId
    );

    this.unitsList = data.filter(
      element => element.formulario_id !== environment.formId
    )

    //this looks for the layer based on name.
    const map = this.mapService.getMap();
    this.formsLayer = map.allLayers.find(function (layer) {
      return layer.title.toLowerCase().includes('captura');
    })
  }

  geticon(estado) {
    switch (estado) {
      case 'Aprobado':
        return 'sentiment_very_satisfied'
      case 'Rechazado':
        return 'sentiment_very_dissatisfied'
      default:
        return 'sentiment_dissatisfied'
    }
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected(selection, data) {
    const numSelected = selection.selected.length;
    const numRows = data.data.length;
    return numSelected === numRows;
  }
  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows(selection, data) {

    if (this.isAllSelected(selection, data)) {
      selection.clear();
      this.observation.enable()
      return;
    }

    selection.select(...data.data);
    this.observation.disable()
  }

  selectRow(event, row, selection) {
    const control = this.observation.get(row.formulario_campo_nombre);

    event ? selection.toggle(row) : null;
    event.checked ? control.disable() : control.enable()
  }

  filterFields(fields) {

    const filterPredicateA = (field) => {
      return !this.onSiteFields.includes(field.formulario_campo_id) && !this.excludedFields.includes(field.formulario_campo_id);
    }
    const filterPredicateB = (field) => {
      return this.onSiteFields.includes(field.formulario_campo_id) && !this.excludedFields.includes(field.formulario_campo_id);
    }

    const filteredFieldsA = fields.filter(filterPredicateA);
    const filteredFieldsB = fields.filter(filterPredicateB);

    return [filteredFieldsA, filteredFieldsB];
  }

  // Method to handle page events
  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;

  }
  // this completes the mat stepper steps, programatically
  completeStep() {
    this.stepper.selected.completed = true;
    this.stepper.next();
  }
  // Method get form data when first step is completed
  async getFormData(formulario_captura_id: any, nic: any) {

    const fields = [];

    const data = await this.assetDataService.getFormularioCapturaCampoByFormId({ formulario_captura_id: formulario_captura_id }).toPromise()
    data['SDTformulario_captura_campo'].forEach(element => {

      const row = {
        formulario_campo_nombre: element.formulario_campo_nombre,
        formulario_captura_campo_id: element.formulario_captura_campo_id,
        formulario_captura_campo_valor: element.formulario_captura_campo_valor,
        formulario_captura_campo_capturaencampo: element.formulario_captura_campo_capturaencampo,
        formulario_captura_campo_observacion: element.formulario_captura_campo_observacion,
        formulario_campo_id: element.formulario_campo_id,
        formulario_captura_campo_aprobado: element.formulario_captura_campo_aprobado,
      };

      if (this.isFormReseted) {
        this.observation.get(element.formulario_campo_nombre).setValue(element.formulario_captura_campo_observacion)
      }
      else {
        this.observation.addControl(element.formulario_campo_nombre, new FormControl(element.formulario_captura_campo_observacion));
      }



      fields.push(row)
    });

    const [filteredFieldsDigital, filteredFieldsOnSite] = this.filterFields(fields);
    this.formDigitalData.data = filteredFieldsDigital;
    this.formOnSiteData.data = filteredFieldsOnSite;

    const units = this.unitsList.filter(element =>
      element.formulario_captura_scene === nic
    )

    if (units.length > 0) {

      units.forEach(async unitElement => {
        const unitData = await this.assetDataService.getFormularioCapturaCampoByFormId({ formulario_captura_id: unitElement.formulario_captura_id }).toPromise();
        const auxArray = []

        if (unitElement.formulario_id === environment.residencialFormId) {
          auxArray.push({
            formulario_campo_nombre: 'Tipo',
            formulario_captura_campo_valor: 'Residencial',
          });
        } else if (unitElement.formulario_id === environment.noResidencialFormId) {
          auxArray.push({
            formulario_campo_nombre: 'Tipo',
            formulario_captura_campo_valor: 'No Residencial',
          });
        }

        unitData['SDTformulario_captura_campo'].forEach(element => {
          const row = {
            formulario_campo_nombre: element.formulario_campo_nombre,
            formulario_captura_campo_valor: element.formulario_captura_campo_valor,
          }
          auxArray.push(row)
        })

        this.unitsArray.push(auxArray)
        this.formUnitsData.data = this.unitsArray[0]
      });
    }

    this.setSelectionApproval();
  }
  openPicture(url) {
    window.open(url)
  }
  // this will filter the panels based on the user input
  filterForms(value: string) {
    if (value) {
      // Filter the list based on the input value
      this.filteredList = this.list.filter(object => object.formulario_captura_scene.toLowerCase().includes(value.toLowerCase()));
      this.pageIndex = 0
    } else {
      this.filteredList = []
    }
    if (this.filteredList.length === 0) {
      this.emptySearchMessage = 'No hay encuestas asociadas al NIC ingresado'
    }
  }

  setSelectionApproval() {
    this.formDigitalData.data.forEach(row => {
      if (row.formulario_captura_campo_aprobado === true) {
        this.digitalSelection.select(row)
        this.observation.get(row.formulario_campo_nombre).disable()
      }
    });

    this.formOnSiteData.data.forEach(row => {
      if (row.formulario_captura_campo_aprobado === true) {
        this.onSiteSelection.select(row)
        this.observation.get(row.formulario_campo_nombre).disable()
      }
    })
  }

  toggleDigitalDataDisplay() {
    this.showDigitalData = !this.showDigitalData;
    this.showOnSiteData = false;
    this.showUnitsData = false;
    this.formDigitalData.paginator ? null : this.formDigitalData.paginator = this.paginator.toArray()[1];
  }

  toggleOnSiteDataDisplay() {
    this.showOnSiteData = !this.showOnSiteData;
    this.showDigitalData = false;
    this.showUnitsData = false;
    this.formOnSiteData.paginator ? null : this.formOnSiteData.paginator = this.paginator.toArray()[2];
  }

  toggleUnitsDisplay() {
    this.showUnitsData = !this.showUnitsData;
    this.showDigitalData = false;
    this.showOnSiteData = false;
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
  // this function prevents the user to type a letter on myNic input
  onKeyDown(event: KeyboardEvent) {
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }
  //check if an specific field has beeen aproved
  isFieldApproved(formulario_campo_nombre, selection) {
    return selection.selected.some(obj => Object.values(obj).includes(formulario_campo_nombre));
  }

  async approveForm(formulario_captura_id, selection, data, buttonId) {
    try {
      data.data.forEach(async row => {
        const hashRequest = await this.assetDataService.getFormularioCapturaCampo(row.formulario_captura_campo_id).toPromise();
        const isFieldApproved = this.isFieldApproved(row.formulario_campo_nombre, selection);

        hashRequest.formulario_captura_campo_aprobado = isFieldApproved
        hashRequest.formulario_captura_campo_observacion = isFieldApproved ? '' : this.observation.get(row.formulario_campo_nombre).value;

        this.assetDataService.updateFormularioCapturaCampo(row.formulario_captura_campo_id, hashRequest).subscribe();
      })

      const hashRequestFormularioCaptura = await this.assetService.getActive(formulario_captura_id).toPromise();

      hashRequestFormularioCaptura.formulario_captura_usuario_cc = this.loginService.getuserId();
      hashRequestFormularioCaptura.formulario_captura_fecha_calidad = new Date();

      let campo: string;

      if (selection === this.digitalSelection) {
        campo = 'formulario_captura_apro_digital';
        this.digitalFinished = true;
      } else if (selection === this.onSiteSelection) {
        campo = 'formulario_captura_apro_campo';
        this.onSiteFinished = true;
      }

      const status = this.isAllSelected(selection, data) ? 'Aprobado' : 'Rechazado';
      hashRequestFormularioCaptura[campo] = status;

      if (status === 'Aprobado') {
        if (campo === 'formulario_captura_apro_digital') {
          if (hashRequestFormularioCaptura.formulario_captura_apro_campo === 'Aprobado') {
            hashRequestFormularioCaptura.formulario_captura_estado_captura = 'Aprobado'
          }
        } else if (campo === 'formulario_captura_apro_campo') {
          if (hashRequestFormularioCaptura.formulario_captura_apro_digital === 'Aprobado') {
            hashRequestFormularioCaptura.formulario_captura_estado_captura = 'Aprobado'
          }
        }
      } else {
        hashRequestFormularioCaptura.formulario_captura_estado_captura = 'Rechazado'
      }

      this.assetService.updateActive(formulario_captura_id, hashRequestFormularioCaptura).subscribe(response => { console.log(response) })
      this.estado_calidad = 'Exitoso'
      this.showDigitalData = false;
      this.showOnSiteData = false;
      const button = document.getElementById(buttonId)
      button.className = 'disabled'
      this.showFinalButton = true

    } catch (error) {
      this.estado_calidad = 'Fallido'
    }
    this.highlightItem?.remove();

  }

  onPageChangeUnitsTable(event) {
    this.formUnitsData.data = this.unitsArray[event.pageIndex]
  }

  reset() {
    this.filteredList = [];
    this.showDigitalData = false;
    this.showOnSiteData = false;
    this.showUnitsData = false;
    this.estado_calidad = 'Inconcluso'
    this.unitsArray = [];
    this.formUnitsData.data = this.unitsArray;

    const buttonDigital = document.getElementById('digitalDataButton')
    buttonDigital.className = 'icon'

    const buttonOnSite = document.getElementById('onSiteDataButton')
    buttonOnSite.className = 'icon'
    this.observation.reset();
    this.observation.enable();
    this.highlightItem?.remove();
    this.digitalSelection.clear();
    this.onSiteSelection.clear();
    this.digitalFinished = false;
    this.onSiteFinished = false;
    this.showFinalButton = false;
    this.paginator.toArray().map(x => x.pageIndex = 0);
    this.isFormReseted = true;
  }

}
