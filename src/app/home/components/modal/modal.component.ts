import { Component, OnInit, Inject, ViewChild } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { ActiveService } from '../../../view/services/active.service';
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

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
})
export class ModalComponent implements OnInit {

  @ViewChild('nicInput', { read: MatAutocompleteTrigger }) nicAutoCompleteTrigger: MatAutocompleteTrigger;

  myNic = new FormControl('');
  nicOptions: any[] = []
  ciiuOptions: any[] = []
  nicFilteredOptions: Observable<string[]>;
  addressFilteredOptions: any;
  ciiuFilteredOptions: any;
  myForm: FormGroup;
  myFormU: FormGroup;
  myFormCheck: FormGroup;
  myFormObservacion: FormControl = new FormControl('');
  myFormNewOrEdit: FormGroup =  new FormGroup({
    newRecord: new FormControl(),
    editRecord: new FormControl()
  });

  lat: any;
  lng: any;
  posX: any;
  posY: any;
  formId: any;
  fields: any[];
  usuarioId: number;
  fieldTypes: any;
  optionsField: string[][];
  usuarioRol: string;
  fechaCaptura: string;

  graphic: any;
 
  selectedFilesArray: any[] = [];

  constructor(
    protected mapService: MapService,
    protected loginService: LoginService,
    protected formService: FormService,
    protected fieldFormService: FieldFormService,
    protected activeService: ActiveService,
    protected objectTypesService: ObjectTypesService,
    protected subscriberService: SubscriberService,
    protected geocodeService: GeocodeService,
    private dialogRef: MatDialogRef<ModalComponent>,
    private _snackBar: MatSnackBar,
    private formBuilder: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {

    this.graphic = data.graphic;
    // this.datosFormulario = data.datosFormulario;

    this.lat = data.graphic.geometry.centroid.latitude; // cambiar por las coordenadas del click
    this.lng = data.graphic.geometry.centroid.longitude;
    this.posX = data.graphic.geometry.centroid.x;
    this.posY = data.graphic.geometry.centroid.y;

    this.formId = mapService.getCurrentFormId();
    this.usuarioId = loginService.getuserId();
    this.usuarioRol = loginService.getUserRol();

    this.myFormU = this.formBuilder.group({});
    this.myForm = this.formBuilder.group({});
    this.myFormCheck = this.formBuilder.group({});

    this.objectTypesService.getObjectTypes().subscribe(async (data: {}) => {
      this.fieldTypes = data;
      this.fields = await this.getFields(this.formId, this.myForm);
      this.myForm.get('Predio').setValue(this.graphic.attributes.codigo_uni);
      this.myForm.get('Predio').disable()
      this.getTypes(this.fields);
      this.fields.forEach(field => {
        this.myFormCheck.addControl(field.formulario_campo_nombre, this.formBuilder.control(false))
      });
    });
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
  }
  // this function prevents the user to type a letter 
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
          .geocodeAddress(
            event.target.value
          ).subscribe((data: any) => {
            this.addressFilteredOptions = data.candidates;
          });
      } else if (field == 'Actividad Económica') {
        const filteredOptions = this._filter(event.target.value || '', this.ciiuOptions, true);
        this.ciiuFilteredOptions = filteredOptions;
      }
    } else {
      if (field === 'Dirección') {
        this.addressFilteredOptions = [];
      } else if (field === 'Actividad Económica') {
        this.ciiuFilteredOptions = [];
      }
    }
  }
  //this function is used to observe the change on matAutoComplete NIC input
  formNicChange(): void {
    if (this.myNic.value && this.myNic.value.trim().length > 3) {
      this.nicAutoCompleteTrigger.openPanel();
      this.myForm.get('NIC').setValue(this.myNic.value);
      this.myFormU.get('NIC').setValue(this.myNic.value);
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
  // this function filter this.fields so Nic is not rendered, some fields are shown based on device
  filterFields(fields) {
    const isMobile = this.isMobileDevice();
    const filterPredicate = (field) => {
      const isDesktop = !isMobile;
      const isMobileFilter = field.formulario_campo_filtro.toLowerCase() === 'mobile' || field.formulario_campo_filtro === '';
      const isDesktopFilter = field.formulario_campo_filtro.toLowerCase() === 'desktop' || field.formulario_campo_filtro === '';
      const isExcludedField = field.formulario_campo_nombre.toLowerCase() === 'nic' || field.formulario_campo_nombre.toLowerCase() === 'predio';
      return (isMobile && isMobileFilter || isDesktop && isDesktopFilter) && !isExcludedField;
    };
    return fields.filter(filterPredicate);
  }
  // this function is passed to displayWith in matAutoComplete to show description and not code
  displayCiiu(optionCode: string): string {
    const option = this.ciiuOptions.find((o) => o.Ciiu_Codigo === optionCode);
    return option ? option.Ciiu_DescripcionActividad : '';
  }
  //handler for image input
  async onFileSelected(event: any, formControlName: string) {
    let urlService = environment.apiUrl.replace( 'rest','ImagenApp/')
    const value = event.target.files[0];
    this.selectedFilesArray.push(value);
    this.myForm.controls[formControlName].setValue(urlService + value.name);
  }
  // this method checks if the user is using a mobile device
  isMobileDevice(): boolean {
    const userAgent = navigator.userAgent.toLowerCase();
    return userAgent.includes('mobile') || userAgent.includes('tablet');
  }
  //get every field in the specified form and creates the formControl
  async getFields(formId: number, formGroup): Promise<any[]> {
    const dataField = await this.fieldFormService.getFieldForm({ formulario_id: formId }).toPromise();
    const fieldsArray = dataField['SDTFormularioid'];
    fieldsArray.forEach(element => {
      formGroup.addControl(element.formulario_campo_nombre, this.formBuilder.control(''))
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
  checkNic(){
    if(this.myNic.value ==''){
      return
    }
    this.activeService.getFormByNic({"formulario_captura_scene": this.myNic.value}).toPromise().then((data)=>{
      if (data['SDTformulario_captura'].length>0){
        this.myFormNewOrEdit.get('editRecord').setValue(true)
        this.myFormNewOrEdit.get('newRecord').setValue(false)
      } else{
        this.myFormNewOrEdit.get('newRecord').setValue(true)
        this.myFormNewOrEdit.get('editRecord').setValue(false)
      }
    })
  }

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
              fieldsArray[index].fieldsRelation = await this.getFields(element['formulario_campo_relacion'], this.myFormU);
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

  // setCheckCalidadToFalse() {
  //   if (this.usuarioRol === 'Calidad') {
  //     this.fields.forEach(() => {
  //       this.checkCalidad.push(false);
  //     });
  //   }
  // }

  // setDisableFieldsToFalse() {
  //   if (this.usuarioRol !== 'Reconocedor') {
  //     this.fields.forEach(() => {
  //       this.disableFields.push(true);
  //     });
  //   }
  // }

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

  createActiveUn(formId, fieldsArray, formControlName) {
    this.myForm.controls[formControlName].setValue(true)
    const activeDetails = {
      formulario_captura_scene: '',
      formulario_captura_latitud: this.lat,
      formulario_captura_longitud: this.lng,
      formulario_captura_x: '', //this.posX,
      formulario_captura_y: '', //this.posY,
      formulario_captura_altitud: '',
      formulario_captura_estado: 1,
      formulario_captura_fecha: this.getCurrentDate(),
      formulario_id: formId,
      usuario_realgisId: this.usuarioId,
      formulario_captura_observacion: '',
    };
    this.activeService
      .createActive(activeDetails)
      .subscribe(responseData => {
        //console.log(responseData)
        this.createCapture(responseData, fieldsArray, this.myFormU.value);
        this.myFormU.reset()

        this._snackBar.open(
          'La unidad ha sido creada con éxito',
          'cerrar',
          {
            horizontalPosition: 'center',
            verticalPosition: 'top',
          }
        );
      })
  }

  public createActive() {
    const toBase64 = file => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });

    //  Conversion del blob y envio

    let Main = async () => {
      //@ts-ignore
      let nameFile = this.selectedFilesArray[0].name

      for (let i = 0; i < this.selectedFilesArray.length; i++) {
        const convertedFile = await toBase64(this.selectedFilesArray[i]);

        const reqPost = { "NombreImagen": nameFile, "ImagenBase64": convertedFile.toString().split(',')[1] }
        this.formService.postImages(reqPost).subscribe((res) => { console.log(res) })
      }
    };
    Main.call(this);

    const activeDetails = {
      formulario_captura_scene: this.myNic.value,
      formulario_captura_latitud: this.lat,
      formulario_captura_longitud: this.lng,
      formulario_captura_x: '', //this.posX,
      formulario_captura_y: '', //this.posY,
      formulario_captura_altitud: '', //De donde obtener la altitud?
      formulario_captura_estado: 1,
      formulario_captura_fecha: this.getCurrentDate(),
      formulario_id: this.formId,
      usuario_realgisId: this.usuarioId,
      formulario_captura_observacion: this.myFormObservacion.value, //Aqui va la observacion de Calidad
    };
    this.activeService
      .createActive(activeDetails)
      .subscribe(responseData => {
        this.dialogRef.close({ data: responseData });
        this.createCapture(responseData, this.fields, this.myForm.value, this.myFormCheck.value);
        this._snackBar.open(
          'El registro: ' + this.myNic.value + ' ha sido creado con éxito',
          'cerrar',
          {
            horizontalPosition: 'center',
            verticalPosition: 'top',
          }
        );
        this.dialogRef.close();
      });
  }

  // setAttributesPredio(
  //   data: { [x: string]: any },
  //   counter?: number,
  //   estado?: string
  // ) {
  //   let graphicUpdate = this.graphic;
  //   if (estado) {
  //     graphicUpdate.attributes.estado = estado;
  //     graphicUpdate.attributes.formulario_captura_id =
  //       data['formulario_captura_id'];
  //   }
  //   if (counter) {
  //     graphicUpdate.attributes.n_predios = counter;
  //     graphicUpdate.attributes.formulario_captura_id =
  //       data['formulario_captura_id'];
  //   }
  //   graphicUpdate.layer.applyEdits({
  //     updateFeatures: [graphicUpdate],
  //   });
  // }

  // getAttributesPredio() {
  //   return this.graphic;
  // }

  createCapture(data: { [x: string]: any }, fieldsArray, controlValues, checkControlValues?) {
    fieldsArray.forEach((field) => {
      const capture = {
        formulario_captura_id: data.formulario_captura_id,
        formulario_campo_id: field.formulario_campo_id,
        formulario_captura_campo_valor: controlValues[field.formulario_campo_nombre]
      };
      if (checkControlValues) {
        capture['formulario_captura_campo_capturaencampo'] = checkControlValues[field.formulario_campo_nombre];
      }
      this.activeService.createCapture(capture).subscribe(() => { });
    });
  }
  //Funcion de validar para el rol de calidad

  // validateCapture() {
  //   let formIds = this.formularioEdit.map((x) => x.campo_captura_id);

  //   for (let fid = 0; fid < formIds.length; fid++) {
  //     this.fieldCapFormService
  //       .getFieldCapForm(formIds[fid])
  //       .subscribe((data: {}) => {
  //         //request
  //         let req = {
  //           formulario_captura_id: data['formulario_captura_id'],
  //           formulario_captura_campo_valor:
  //             data['formulario_captura_campo_valor'],
  //           formulario_captura_campo_aprobado: this.checkCalidad[fid],
  //           formulario_captura_campo_consecutivo:
  //             data['formulario_captura_campo_consecutivo'],
  //           formulario_captura_campo_tipo:
  //             data['formulario_captura_campo_tipo'],
  //           formulario_captura_campo_id: data['formulario_captura_campo_id'],
  //           formulario_campo_id: data['formulario_campo_id'],
  //           gx_md5_hash: data['gx_md5_hash'],
  //         };

  //         this.fieldCapFormService
  //           .updateFieldCapForm(formIds[fid], req) //
  //           .subscribe(() => {
  //             this._snackBar.open(
  //               'El registro: ' + this.myNic.value + ' ha sido Validado',
  //               '',
  //               {
  //                 duration: 2000,
  //                 horizontalPosition: 'center',
  //                 verticalPosition: 'top',
  //               }
  //             );
  //           }
  //           );
  //       });
  //   }
  //   this.dialogRef.close();
  // }

  // updateCapture() {
  //   for (let i = 0; i < this.formularioEdit.length; i++) {
  //     if (
  //       this.formularioEdit[i].valor != this.referenceInput[i].valor &&
  //       this.formularioEdit[i].valor != undefined
  //     ) {
  //       this.fieldCapFormService
  //         .getFieldCapForm(this.formularioEdit[i].campo_captura_id)
  //         .subscribe((data: {}) => {
  //           // // request
  //           let req = {
  //             formulario_captura_id: data['formulario_captura_id'],
  //             formulario_captura_campo_aprobado:
  //               data['formulario_captura_campo_aprobado'],
  //             formulario_captura_campo_valor: this.formularioEdit[i]['valor'],
  //             formulario_captura_campo_consecutivo:
  //               data['formulario_captura_campo_consecutivo'],
  //             formulario_captura_campo_tipo:
  //               data['formulario_captura_campo_tipo'],
  //             formulario_captura_campo_id: data['formulario_captura_campo_id'],
  //             formulario_campo_id: data['formulario_campo_id'],
  //             gx_md5_hash: data['gx_md5_hash'],
  //           };
  //           //  // // update
  //           this.fieldCapFormService
  //             .updateFieldCapForm(data['formulario_captura_campo_id'], req)
  //             .subscribe((resp) => {

  //             });
  //         });
  //     }
  //   }
  //   this._snackBar.open(
  //     'El registro: ' + this.myNic.value + ' ha sido actualizado con éxito',
  //     '',
  //     {
  //       duration: 2000,
  //       horizontalPosition: 'center',
  //       verticalPosition: 'top',
  //     }
  //   );
  //   this.dialogRef.close();
  // }


  // checkCampoFunction() {
  //   this.disableFields = this.checkCampo;
  // }

  // checkCalidadFunction() {
  //   console.log(this.checkCalidad);
  // }
}