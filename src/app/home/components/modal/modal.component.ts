import { Component, OnInit, Inject, ViewChild, ViewChildren, QueryList } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { AssetService } from '../../services/forms/form-cap.service';
import { FormCapRowService } from '../../services/forms/form-cap-row.service';
import { FormService } from '../../services/forms/form.service';
import { FieldFormService } from '../../services/forms/field-form.service';
import { MapService } from '../../../view/services/map.service';
import { LoginService } from '../../services/login/login.service';
import { ObjectTypesService } from '../../services/forms/object-types.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { SubscriberService } from '../../services/subscriber/subscriber.service';
import { GeocodeService } from "../../services/geocode/geocode.service";
import { environment } from 'src/environments/environment';
import { MatPaginator } from '@angular/material/paginator';
import { Validators } from '@angular/forms';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import Graphic from '@arcgis/core/Graphic';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
})
export class ModalComponent implements OnInit {
  @ViewChildren(MatPaginator) paginatorList: QueryList<MatPaginator>;
  @ViewChild('nicInput', { read: MatAutocompleteTrigger }) nicAutoCompleteTrigger: MatAutocompleteTrigger;
  
  
  isMinimized: boolean = false;
  myNic = new FormControl('');
  nicOptions: any[] = []
  ciiuOptions: any[] = []
  nicFilteredOptions: Observable<string[]>;
  addressFilteredOptions: any;
  ciiuFilteredOptions: any;
  myForm: FormGroup;
  residencialFormGroup: any[] = [];
  noResidencialFormGroup: any[] = [];
  myFormCheck: FormGroup;
  myFormObservacion: FormControl = new FormControl('');
  newRecord: boolean;
  editRecord: boolean = false
  existingRecord: boolean;
  existingDataForm: FormGroup = new FormGroup({});
  isPaginatorLastPage: boolean
  graphicsLayer = new GraphicsLayer({ title: 'graphic', listMode: "hide" });
  formularioCapturaId: number;
  displayEditButton: boolean = false;
  existingData: any;
  existingResidencialData: any[] = [];
  existingNoResidencialData: any[] = [];
  creationUser;

  activePageResidencial: number = 0;
  activePageNoResidencial: number = 0;

  numbeOfUnits: number = 0;
  mapPoint: { lat: number, lon: number };
  graphic: any;
  formId: any;
  fields: any[];
  usuarioId: number;
  fieldTypes: any;
  optionsField: string[][];
  usuarioRol: string;
  fechaCaptura: string;
  showButton: boolean = true;
  selectedFilesArray: any[] = [];

  geographicEdition: boolean = false;
  newLatitude: number;
  newLongitude: number;

  waitFor: boolean;
  showSpinner: boolean = true;
  constructor(
    protected mapService: MapService,
    protected loginService: LoginService,
    protected formService: FormService,
    protected fieldFormService: FieldFormService,
    protected formCapRow: FormCapRowService,
    protected assetService: AssetService,
    protected objectTypesService: ObjectTypesService,
    protected subscriberService: SubscriberService,
    protected geocodeService: GeocodeService,
    private dialogRef: MatDialogRef<ModalComponent>,
    private _snackBar: MatSnackBar,
    private formBuilder: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {

    if (data['formulario_captura_scene']) {
      this.myNic.setValue(data['formulario_captura_scene']);
      this.waitFor = true

    }

    this.graphic = data.graphic;
    this.mapPoint = data.mapPoint;

    this.formId = mapService.getCurrentFormId();
    this.usuarioId = loginService.getuserId();
    this.usuarioRol = loginService.getUserRol();
    // this are arrays of formGroups used to store unidades residenciales and no residenciales
    this.residencialFormGroup[0] = this.formBuilder.group({});
    this.noResidencialFormGroup[0] = this.formBuilder.group({});

    this.myForm = this.formBuilder.group({});
    this.myFormCheck = this.formBuilder.group({});

    this.objectTypesService.getObjectTypes().subscribe(async (data: {}) => {
      this.fieldTypes = data;
      this.fields = await this.getFields(this.formId, this.myForm);
      
     // this.graphic ? this.myForm.get('Predio').setValue(this.graphic.attributes.codigo_uni) : null;
     // this.myForm.get('Correo electronico').setValidators([Validators.email])
      await this.getTypes(this.fields);
      this.fields.forEach(field => {
        this.myFormCheck.addControl(field.formulario_campo_nombre, this.formBuilder.control(false))
      });

      this.waitFor? this.checkNic():null;
      this.showSpinner = false;
      
    });

    
  }
  // methods to handle modal minimization
  onMinimize() {
    console.log('minimize')
    this.isMinimized = true;
  }

  onMaximize() {
    console.log('maximize')
    this.isMinimized = false;
  }

  ngOnInit() {
    // this retrieves the NICs from suscriptor table and push them into the matAutoComplete array
    let suscriptoresArray;
    this.subscriberService.getSuscriptores().toPromise().then((data) => {
      suscriptoresArray = data;
      suscriptoresArray.forEach(element => {
        this.nicOptions.push(element['suscriptor_predio'])
      });
    });
    // this retrieves the CIIU from actividad table and push them into the matAutoComplete array
    let ciiuArray;
    this.subscriberService.getActividadesEconomicas().toPromise().then((data) => {
      ciiuArray = data
      ciiuArray.forEach(element => {
        this.ciiuOptions.push(element)
      })
    });
    // this calls the filter option in the NicOptions as an observable
    this.nicFilteredOptions = this.myNic.valueChanges.pipe(
      startWith(''),
      map(value => value.length > 3 ? this._filter(value, this.nicOptions) : null),
    );

    this.mapService.getMap().add(this.graphicsLayer);

   

  }
  // this function prevents the user to type a letter on myNic input
  onKeyDown(event: KeyboardEvent) {
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }
  //this function is used to observe the change on matAutoComplete inputs
  formInputChange(event, field?): void {
    if (event.target.value && event.target.value.trim().length > 0) {
      if (field == 'Dirección') {
        this.geocodeService
          .geocodeAddress(event.target.value)
          .subscribe((data: any) => { this.addressFilteredOptions = data.candidates });
      } else if (field == 'Actividad Económica') {
        const filteredOptions = this._filter(event.target.value || '', this.ciiuOptions, true);
        this.ciiuFilteredOptions = filteredOptions;
      }
    } else {
      this[field === 'Dirección' ? 'addressFilteredOptions' : 'ciiuFilteredOptions'] = [];
    }
  }
  //this function is used to observe the change on matAutoComplete NIC input
  formNicChange(): void {
    if (this.myNic.value && this.myNic.value.trim().length > 3) {
      this.nicAutoCompleteTrigger.openPanel();
      //this.myForm.get('NIC').setValue(this.myNic.value);
      //this.residencialFormGroup[0].get('NIC').setValue(this.myNic.value);
      //this.noResidencialFormGroup[0].get('NIC').setValue(this.myNic.value);
    } else {
      this.nicAutoCompleteTrigger.closePanel();
    }
  }
  //this function filter the values for the matAutoComplete
  private _filter(value: string, optionsArray, ciiu?): string[] {
    const filterValue = value.toLowerCase();
    if (ciiu) {
      return optionsArray.filter(option => option['Ciiu_DescripcionActividad'].toLowerCase().includes(filterValue));
    } else {
      return optionsArray.filter(option => option.toLowerCase().includes(filterValue));
    }
  }
  // this function filter this.fields so Nic is not rendered, some fields are shown based on device, the filtered fields are also disabled in the formControl
  filterFields(fields) {
    const isMobile = this.isMobileDevice();
    const filterPredicate = (field) => {
      const isDesktop = !isMobile;
      const isMobileFilter = field.formulario_campo_filtro.toLowerCase() === 'mobile' || field.formulario_campo_filtro === '';
      const isDesktopFilter = field.formulario_campo_filtro.toLowerCase() === 'desktop' || field.formulario_campo_filtro === '';
      const shouldDisableControl = (isMobile && isDesktopFilter && field.formulario_campo_filtro !== '') || (isDesktop && isMobileFilter && field.formulario_campo_filtro !== '');
      if (shouldDisableControl && this.myForm.contains(field.formulario_campo_nombre)) {
        this.myForm.get(field.formulario_campo_nombre).disable(); // disable the formControl in myForm
      }
      const isExcludedField = field.formulario_campo_nombre.toLowerCase() === 'nic' || field.formulario_campo_nombre.toLowerCase() === 'predio';
      return (isMobile && isMobileFilter || isDesktop && isDesktopFilter) && !isExcludedField;
    };
    return fields.filter(filterPredicate);
  }
  // this function is passed to displayWith in matAutoComplete to show description and not code
  displayCiiuDescription(optionCode: any): string {
    const option = this.ciiuOptions.find((o) => o.Ciiu_Codigo === Number(optionCode));
    return option ? option.Ciiu_DescripcionActividad : '';
  }
  //handler for image input
  async onFileSelected(event: any, formControlName: string) {

    const urlService = environment.apiUrl.replace('rest', 'ImagenApp/');
    const file = event.target.files[0];
    const extension = file.name.split('.').pop();
    const suffix = formControlName === "Foto recibo" ? '_recibo' : formControlName === "Foto fachada" ? '_fachada' : '';

    const newFileName = `${this.myNic.value}${suffix}.${extension}`;
    const modifiedFile = new File([file], newFileName, { type: file.type });
    this.selectedFilesArray.push(modifiedFile);

    const control = this.editRecord ? this.existingDataForm.controls[formControlName] : this.myForm.controls[formControlName];
    control.setValue(urlService + newFileName);
  }

  // this method checks if the user is using a mobile device
  isMobileDevice(): boolean {
    const userAgent = navigator.userAgent.toLowerCase();
    return userAgent.includes('mobile') || userAgent.includes('tablet');
  }
  //get every field in the specified form and creates the formControl
  async getFields(formId: any, formGroup): Promise<any[]> {
    const dataField = await this.fieldFormService.getFieldForm({ formulario_id: formId }).toPromise();
    const fieldsArray = dataField['SDTFormularioid'];
    fieldsArray.forEach(element => {
      if (element.formulario_campo_nombre === 'Numero de pisos'){
        formGroup.addControl(element.formulario_campo_nombre, this.formBuilder.control(1));
      }
      else {
        formGroup.addControl(element.formulario_campo_nombre, this.formBuilder.control(''));
      }
      
    });
    return fieldsArray;
  }
  //this is used to retrieve the current date in YYYY-MM-DD format
  getCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = ('0' + (now.getMonth() + 1)).slice(-2);
    const day = ('0' + now.getDate()).slice(-2);
    const currentDate = year + '-' + month + '-' + day;
    return currentDate;
  }
  // this checks for created forms with the same nic
  async checkNic() {
    if (this.myNic.value) {
      const data = await this.assetService.getFormByNic({ "formulario_captura_scene": this.myNic.value }).toPromise();
      const forms = data['SDTformulario_captura'];
      const nicExists = forms.length > 0

      if (nicExists) {
        forms.forEach( form => {
          if (form.formulario_id === environment.formId) {
            console.log(form)
            this.getExistingData(form.formulario_captura_id, 'mainForm')
            this.formularioCapturaId = form.formulario_captura_id; // check if neccesary
            this.myFormObservacion.setValue(form.formulario_captura_observacion);
            this.creationUser = form.usuario_realgisId;
            this.mapPoint = {lat: form.formulario_captura_latitud, lon: form.formulario_captura_longitud}

          } else if (form.formulario_id === environment.residencialFormId) {
            this.getExistingData(form.formulario_captura_id, 'residencialForm');
          } else if (form.formulario_id === environment.noResidencialFormId) {
            this.getExistingData(form.formulario_captura_id, 'noResidencialForm')
          }
        });
      }
      this.existingRecord = this.displayEditButton = nicExists;
      this.newRecord = !nicExists;
      this.myNic.disable();
      this.showButton = false;
      this.waitFor = false;
      console.log(this.existingDataForm)
    }
  }
  // this clears myNic form  and reset values on all forms
  clearNic() {
    this.showButton = true;
    this.myNic.setValue('');
    this.myNic.enable();
    this.existingRecord = this.displayEditButton = this.newRecord = this.editRecord = false;
    this.existingDataForm = new FormGroup({});
    this.myFormObservacion.reset();
    this.creationUser = undefined;
    this.residencialFormGroup = this.residencialFormGroup.slice(-1);
    this.noResidencialFormGroup = this.noResidencialFormGroup.slice(-1);
  }
  // handles the creation of the forms to display the existing data
  async getExistingData(formulario_captura_id: any, form: string, index?: number) {
    let group: FormGroup;
    switch (form) {
      case 'mainForm':
        const data = await this.formCapRow.getFormularioCapturaCampoByFormId({ "formulario_captura_id": formulario_captura_id }).toPromise();
        this.existingData = data['SDTformulario_captura_campo']
        this.existingData.forEach(row => {
          this.existingDataForm.addControl(row.formulario_campo_nombre, this.formBuilder.control(row.formulario_captura_campo_valor));
          this.myFormCheck.get(row.formulario_campo_nombre).setValue(row.formulario_captura_campo_capturaencampo);
          if (this.usuarioRol === 'Reconocedor campo') {
            row.formulario_captura_campo_capturaencampo ? null : this.existingDataForm.get(row.formulario_campo_nombre).disable();
          } else {
            row.formulario_captura_campo_capturaencampo ? this.existingDataForm.get(row.formulario_campo_nombre).disable() : null;
          }
        })
        break

      case 'residencialForm':
        const residencialData = await this.formCapRow.getFormularioCapturaCampoByFormId({ "formulario_captura_id": formulario_captura_id }).toPromise();
        this.existingResidencialData.unshift(residencialData['SDTformulario_captura_campo']);
        group = new FormGroup({})
        residencialData['SDTformulario_captura_campo'].forEach(row => {
          group.addControl(row.formulario_campo_nombre, this.formBuilder.control(row.formulario_captura_campo_valor));
        })
        this.residencialFormGroup.unshift(group)
        break

      case 'noResidencialForm':
        const noResidencialData = await this.formCapRow.getFormularioCapturaCampoByFormId({ "formulario_captura_id": formulario_captura_id }).toPromise();
        this.existingNoResidencialData.unshift(noResidencialData['SDTformulario_captura_campo']);
        group = new FormGroup({})
        noResidencialData['SDTformulario_captura_campo'].forEach(row => {
          group.addControl(row.formulario_campo_nombre, this.formBuilder.control(row.formulario_captura_campo_valor));
        })
        this.noResidencialFormGroup.unshift(group)
        break
    }
  }
  //this shows the data on the from when the edit button is pressed
  async displayExistingData() {
    this.editRecord = true;
    this.displayEditButton = false;
  }
  // this handles the paginator event, activePage also works as the index for the createCaptureUn function
  changePage(event: any, formControlName) {
    formControlName === 'Residencial' ? this.activePageResidencial = event.pageIndex : this.activePageNoResidencial = event.pageIndex;
  }
  // this checks if the current page is the las page 
  isLastPage(fieldName: string) {
    const paginatorIndex = fieldName === 'Residencial' ? 0 : 1;
    const paginator = this.paginatorList.toArray()[paginatorIndex];
    this.isPaginatorLastPage = paginator.pageIndex === paginator.getNumberOfPages() - 1;
  }
  // this creates a rows in formulario_captura_campo
  createCapture(data: { [x: string]: any }, fieldsArray, controlValues, checkControlValues?) {
    fieldsArray.forEach((field) => {
      const capture = {
        formulario_captura_id: data.formulario_captura_id,
        formulario_campo_id: field.formulario_campo_id,
        formulario_cap_campo_usuario_creacion: this.usuarioId,
        formulario_captura_campo_valor: controlValues[field.formulario_campo_nombre]
      };
      if (checkControlValues) {
        capture['formulario_captura_campo_capturaencampo'] = checkControlValues[field.formulario_campo_nombre];
      }
      this.formCapRow.createCapture(capture).subscribe();
    });
  }
  // this handles the change on matcheckbox elements when user selects the "tomar en campo option"
  onCheckboxChange(event, controlName) {
    const formGroup = this.editRecord ? this.existingDataForm : this.myForm;
    const control = formGroup.get(controlName);

    const button = document.getElementById(controlName)
    const formField = document.getElementById(`formField_${controlName}`)

    if (event.checked) {
      if (this.usuarioRol === 'Reconocedor') {
        control.disable();
        if (this.editRecord) control.reset();
      } else if (this.usuarioRol === "Reconocedor campo") {
        control.enable();
      }
    
      if (button) {
        button.className = this.usuarioRol === 'Reconocedor' ? 'disabled' : 'upload-icon';
        formField.className = this.usuarioRol === 'Reconocedor' ? 'file-disabled' : 'aligned-left';
      }
    } else {
      if (this.usuarioRol === 'Reconocedor') {
        control.enable();
      } else if (this.usuarioRol === 'Reconocedor campo') {
        control.disable();
      }
    
      if (button) {
        button.className = this.usuarioRol === 'Reconocedor' ? 'upload-icon' : 'disabled';
        formField.className = this.usuarioRol === 'Reconocedor' ? 'aligned-left' : 'file-disabled';
      }
    }
  }

  // ESTA FUNCION DEBERIA REVISARSE
  async getTypes(fieldsArray: any[]) {
    for (let index = 0; index < fieldsArray.length; index++) {
      const element = fieldsArray[index];
      for (let index2 = 0; index2 < this.fieldTypes.length; index2++) {
        const element2 = this.fieldTypes[index2];
        if (element['tipo_objeto_id'] == element2['tipo_objeto_id']) {
          var typeconvert;
          switch (element2['tipo_objeto_icono']) {
            case 'text_fields':
              typeconvert = 'text';
              break;
            case 'numbers':
              typeconvert = 'number';
              break;
            case 'list':
              typeconvert = 'combo';
              fieldsArray[index].options = await this.getOptionsField(element['formulario_campo_id']);
              break;
            case 'event':
              typeconvert = 'date';
              break;
            case 'image':
              typeconvert = 'file';
              break;
            case 'table_view':
              typeconvert = 'relation';
              fieldsArray[index].fieldsRelation = await this.getFields(element['formulario_campo_relacion'], element.formulario_campo_nombre == 'Residencial' ? this.residencialFormGroup[0] : this.noResidencialFormGroup[0]);
              await this.getTypes(fieldsArray[index].fieldsRelation);
              break;
            default:
              break;
          }
          fieldsArray[index].type = typeconvert;
        }
      }
    }
  }

  getOptionsField(id): Promise<string[]> {
    var options = [];
    return new Promise((resolve, reject) => {
      this.fieldFormService.getOptions(id).subscribe((data: []) => {
        data.forEach((element) => {
          options[element['formulario_campo_opcion_orden']] = element['formulario_campo_opcion_valor'];
        });
        resolve(options);
      });
    });
  }
  //this creates a new formGroup for every unit is created in the form
  createNewForm(arrayOfFormGroups, index: number) {
    const existingFormGroup = arrayOfFormGroups[index];
    const formPage = Object.keys(existingFormGroup.controls).reduce((formGroup, controlKey) => {
      formGroup.addControl(controlKey, controlKey.toLowerCase() === 'nic'
        ? this.formBuilder.control(this.myNic.value)
        : this.formBuilder.control('')
      );
      return formGroup;
    }, this.formBuilder.group({}));

    existingFormGroup.disable();
    arrayOfFormGroups.push(formPage);

  }
  //this creates the residencial and no residencial forms and handles the paginator
  createFormUn(formId, fieldsArray, formControlName) {
    const isResidencial = formControlName === 'Residencial'
    const index = isResidencial ? this.activePageResidencial : this.activePageNoResidencial
    this.myForm.get(formControlName).setValue(true)
    this.createNewForm(isResidencial ? this.residencialFormGroup : this.noResidencialFormGroup, index)
    const paginatorIndex = isResidencial ? 0 : 1;
    this.paginatorList.toArray()[paginatorIndex].pageIndex = index + 1;
    if (isResidencial) {
      this.activePageResidencial++;
    } else {
      this.activePageNoResidencial++;
    }

    const formDetails = {
      formulario_captura_scene: this.myNic.value,
      formulario_captura_latitud: this.mapPoint.lat,
      formulario_captura_longitud: this.mapPoint.lon,
      formulario_captura_estado: 1,
      formulario_captura_usuario_creacion: this.usuarioRol === 'Reconocedor campo' ? 1 : 0,
      formulario_captura_fecha: this.getCurrentDate(),
      formulario_id: formId,
      usuario_realgisId: this.usuarioId,
      formulario_captura_observacion: '',
      formulario_captura_usu_campo: this.usuarioRol === 'Reconocedor campo' ? this.usuarioId : 0, // 0 is default, means no onSite survey has been created

    };
    this.assetService
      .createActive(formDetails)
      .subscribe(responseData => {
        this.createCapture(responseData, fieldsArray, isResidencial ? this.residencialFormGroup[index].value : this.noResidencialFormGroup[index].value);
        this.numbeOfUnits++
        this.displaySnackBar('successUnit')
      })
  }

  callImageService() {
    if (this.selectedFilesArray.length > 0) {
      const toBase64 = file => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
      });
      let Main = async () => {
        let nameFile
        for (let i = 0; i < this.selectedFilesArray.length; i++) {
          nameFile = this.selectedFilesArray[i].name
          const convertedFile = await toBase64(this.selectedFilesArray[i]);
          const reqPost = { "NombreImagen": nameFile, "ImagenBase64": convertedFile.toString().split(',')[1] }
          console.log(reqPost)
          this.formService.postImages(reqPost).subscribe((res) => {
            console.log(res)
          })
        }
      };
      Main.call(this);
    }
  }


  public createForm() {

    if (this.myForm.valid) {

      this.callImageService()

      const formDetails = {
        formulario_captura_scene: this.myNic.value,
        formulario_captura_latitud: this.mapPoint.lat,
        formulario_captura_longitud: this.mapPoint.lon,
        formulario_captura_estado: 1,
        formulario_captura_fecha: this.getCurrentDate(),
        formulario_id: this.formId,
        usuario_realgisId: this.usuarioId,
        formulario_captura_usuario_creacion: this.usuarioRol === 'Reconocedor campo' ? 1 : 0,
        formulario_captura_observacion: this.myFormObservacion.value, //Aqui va la observacion de Calidad
        formulario_captura_estado_captura: 'Creado',
        formulario_captura_apro_digital: this.usuarioRol === 'Reconocedor campo' ? '' : 'Creado',
        formulario_captura_apro_campo: this.usuarioRol === 'Reconocedor campo' ? 'Creado' : '',
        formulario_captura_usu_campo: this.usuarioRol === 'Reconocedor campo' ? this.usuarioId : 0,
      };
      this.assetService
        .createActive(formDetails)
        .subscribe(responseData => {
          this.dialogRef.close({ data: responseData });
          this.createCapture(responseData, this.fields, this.myForm.value, this.myFormCheck.value);
          this.displaySnackBar('success')
          this.dialogRef.close();
        });
    } else {
      this.displaySnackBar('error')
    }

  }
  // this method updates an existing form
  updateFormAttributes() {
    this.existingData.forEach(async row => {
      const previous = row.formulario_captura_campo_valor;
      const current = this.existingDataForm.get(row.formulario_campo_nombre).value

      if (previous !== current) {

        const hashRequest = await this.formCapRow.getFormularioCapturaCampo(row.formulario_captura_campo_id).toPromise();

        hashRequest.formulario_captura_campo_valor = current;
        hashRequest.formulario_cap_campo_usua_modif = this.usuarioId;
        hashRequest.formulario_captura_campo_capturaencampo = this.myFormCheck.get(row.formulario_campo_nombre).value;

        this.formCapRow.updateFormularioCapturaCampo(row.formulario_captura_campo_id, hashRequest).subscribe(response => {
          console.log(response);
        });
      }

    })
    this.callImageService();
    this.updateFormCaptura();
    this.displaySnackBar('successEdit');
    this.dialogRef.close();
    this.mapService.emitCustomEvent()
  }
  // this method updates the field "observacion" and "estado_captura" in formulario_captura table
  async updateFormCaptura() {

    const hashRequest = await this.assetService.getActive(this.formularioCapturaId).toPromise();
    const previous = hashRequest.formulario_captura_observacion;
    const current = this.myFormObservacion.value;
    if (previous !== current) {
      hashRequest.formulario_captura_observacion = current;
    }
    if (this.usuarioRol === "Reconocedor campo") {
      if (hashRequest.formulario_captura_apro_campo === 'Rechazado') {
        hashRequest.formulario_captura_apro_campo = 'Corregido';
      } else if (hashRequest.formulario_captura_apro_campo === '') {
        hashRequest.formulario_captura_apro_campo = 'Creado';
        hashRequest.formulario_captura_usu_campo =  this.usuarioId;
      }

    } else if (this.usuarioRol === "Reconocedor" && hashRequest.formulario_captura_apro_digital === 'Rechazado') {
      hashRequest.formulario_captura_apro_digital = 'Corregido'
    }

    hashRequest.formulario_captura_usuario_modificacion = this.usuarioId;
    hashRequest.formulario_captura_fecha_modificacion = new Date();

    if (this.geographicEdition) {
      hashRequest.formulario_captura_latitud = this.newLatitude;
      hashRequest.formulario_captura_longitud = this.newLongitude;
      this.graphicsLayer.removeAll();

    }

    this.assetService.updateActive(this.formularioCapturaId, hashRequest).subscribe(response => { console.log(response) })
  }

  // this shows a message when an action is triggered (insert, upadte)
  displaySnackBar(state) {
    const messages = {
      success: `El registro: ${this.myNic.value} ha sido creado con éxito`,
      error: 'Verifique los datos ingresados',
      successUnit: `La unidad ha sido agregada con exito al Nic: ${this.myNic.value}`,
      successEdit: `El resgitro: ${this.myNic.value} ha sido modificado con éxito`,
      successEditUnit: `La unidad asociada al NIC : ${this.myNic.value} ha sido modificada con éxito `
    };
    this._snackBar.open(messages[state], 'cerrar', { verticalPosition: 'top' });
  }

  updateUnits(fieldName) {
    let currentFormGroup;
    let data;

    if (fieldName === 'Residencial') {
      currentFormGroup = this.residencialFormGroup[this.activePageResidencial];
      data = this.existingResidencialData[this.activePageResidencial];
    } else if (fieldName === 'No Residencial') {
      currentFormGroup = this.noResidencialFormGroup[this.activePageNoResidencial];
      data = this.existingNoResidencialData[this.activePageNoResidencial];
    }

    data.forEach(async row => {
      const previous = row.formulario_captura_campo_valor;
      const current = currentFormGroup.get(row.formulario_campo_nombre).value;

      if (previous !== current) {
        const hashRequest = await this.formCapRow.getFormularioCapturaCampo(row.formulario_captura_campo_id).toPromise();

        hashRequest.formulario_captura_campo_valor = current;
        hashRequest.formulario_cap_campo_usua_modif = this.usuarioId;

        this.formCapRow.updateFormularioCapturaCampo(row.formulario_captura_campo_id, hashRequest).subscribe(response => {
          console.log(response);
        });
      }
    });
    currentFormGroup.disable()
    this.displaySnackBar('successEditUnit')
  }

  getPrediosLayer() {
    const view = this.mapService.getViewMap();
    const foundLayer = view.map.allLayers.find(function (layer) {
      return layer.title.toLowerCase().includes('predios') && layer.type === 'feature';
    });
    return foundLayer
  }

  movePoint() {
    this.mapService.setGeographicEditionState(true)
    this._snackBar.open('Haga click a donde desear mover el suscriptor', '', {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
    const view = this.mapService.getViewMap();
    const layer = this.getPrediosLayer()
    const eventoClick = view.on('click', (event) => {
      view.hitTest(event, { include: layer }).then((response) => {
        if (response.results.length) {

          this.graphicsLayer.removeAll()


          const [lat, lon] = [response.results[0].mapPoint.latitude, response.results[0].mapPoint.longitude]

          this.newLatitude = lat;
          this.newLongitude = lon
          console.log(`${this.newLatitude}, ${this.newLongitude}`);
          const point = { //Create a point
            type: "point",
            longitude: this.newLongitude,
            latitude: this.newLatitude
          };

          const pointGraphic = new Graphic({
            //@ts-ignore
            geometry: point,
          });
          this.graphicsLayer.add(pointGraphic);

          this.geographicEdition = true;

        } else {
          this._snackBar.open('Seleccione un elemento valido sobre el mapa', '', {
            duration: 2000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
          });
          this.geographicEdition = false;
        }
        eventoClick.remove()
        this.mapService.setGeographicEditionState(false)
      }).catch((error) => {
        console.error(error);
      });
    })
  }
  cambiarFormId(event: any) {
    environment.formId = event.value;}
} 
