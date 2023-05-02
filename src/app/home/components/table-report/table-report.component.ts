import { Component, OnInit } from '@angular/core';
import { AssetService } from '../../services/forms/form-cap.service';
import { FormCapRowService } from '../../services/forms/form-cap-row.service';
import { PageEvent } from '@angular/material/paginator';
import { environment } from 'src/environments/environment';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-table-report',
  templateUrl: './table-report.component.html',
  styleUrls: ['./table-report.component.css']
})
export class TableReportComponent implements OnInit {
  list: any[] = [];
  filteredList: any[];

  // Pagination variables
  pageSize = 5;
  pageIndex = 0;
  length: number
  menuResPageIndex = 0;
  menuNoResPageIndex = 0;
  // Expansion panel variable
  expandedPanel: number | null = null;
  formData: any[] = [];
  residencialData: any[] = [];
  noResidencialData: any[] = [];
  approval = new FormGroup({});
  observation = new FormGroup({});


  constructor(
    protected assetService: AssetService,
    protected assetDataService: FormCapRowService
  ) { }

  async ngOnInit() {
    const data = await this.assetService.getAllActives().toPromise();
    this.list = data.filter(
      element => element.formulario_id === environment.formId
    );
    this.length = this.list.length;
    this.filteredList = this.list
  }

  onPageChangeMenu(event: PageEvent, unitType) {
    switch (unitType){
      case 'Residencial':
        this.menuResPageIndex = event.pageIndex;
        break
      case 'No Residencial':
        this.menuNoResPageIndex = event.pageIndex;
        break
    }
  }
  // Method to handle page events
  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
    this.formData = []
  }
  // Method to toggle the expansion panel
  async togglePanel(index: number, formulario_captura_id: any, nic: any, event: any) {
    if (event) {
      const data = await this.assetDataService.getFormularioCapturaCampoByFormId({ formulario_captura_id: formulario_captura_id }).toPromise()
      data['SDTformulario_captura_campo'].forEach(async element => {
        // this is used to  get the units from each NIC. this code is complicated as realgis Database HAS ZERO SENSE 
        if ((element.formulario_campo_nombre === "Residencial" || element.formulario_campo_nombre === "No Residencial") && element.formulario_captura_campo_valor === "true") {
          const nicData = await this.assetService.getFormByNic({ "formulario_captura_scene": nic }).toPromise();

          const unitData = nicData['SDTformulario_captura'].filter((x => {
            if (element.formulario_campo_nombre === "Residencial") {
              return x.formulario_id === environment.residencialFormId
            } else if (element.formulario_campo_nombre === "No Residencial") {
              return x.formulario_id === environment.noResidencialFormId
            }
          }))

          unitData.forEach(async (unitElement) => {

            let unitDataRows = await this.assetDataService.getFormularioCapturaCampoByFormId({ formulario_captura_id: unitElement.formulario_captura_id }).toPromise();
            let arrayItem = [];
            unitDataRows['SDTformulario_captura_campo'].forEach(unitDataElement => {
              let unitRow = {
                formulario_campo_nombre: unitDataElement.formulario_campo_nombre,
                formulario_captura_campo_id: unitDataElement.formulario_captura_campo_id,
                formulario_captura_campo_valor: unitDataElement.formulario_captura_campo_valor
              }
              arrayItem.push(unitRow);
            })

            if (unitElement.formulario_id === environment.residencialFormId) {
              this.residencialData.push(arrayItem);
            } else if (unitElement.formulario_id === environment.noResidencialFormId) {
              this.noResidencialData.push(arrayItem);
            }
          })
        }

        const row = {
          formulario_campo_nombre: element.formulario_campo_nombre,
          formulario_captura_campo_id: element.formulario_captura_campo_id,
          formulario_captura_campo_valor: element.formulario_captura_campo_valor
        };
        this.approval.addControl(element.formulario_campo_nombre, new FormControl(false));
        this.observation.addControl(element.formulario_campo_nombre, new FormControl({ value: '', disabled: true }));
        this.formData.push(row);
      });
    } else {
      this.formData = [];
      this.approval = new FormGroup({});
      this.observation = new FormGroup({});
      this.residencialData = [];
      this.noResidencialData = [];
      this.menuNoResPageIndex = 0;
      this.menuResPageIndex = 0;
    }
    this.expandedPanel = this.expandedPanel === index ? null : index;
  }
  // Check if a string is a valid URL WARNING: this approach is dangerous, I will open all url in a new window in browser DS
  isValidUrl(urlString) {
    try {
      return Boolean(new URL(urlString));
    }
    catch (e) {
      return false;
    }
  }
  // this will filter the panels based on the user input
  filterPanels(value: string) {
    
    if (value) {
      // Filter the list based on the input value
      this.filteredList = this.list.filter(object => object.formulario_captura_scene.toLowerCase().includes(value.toLowerCase()));
      this.length = this.filteredList.length;
      this.pageIndex = 0
    } else {
      // If the input is empty, show all the items in the list
      this.filteredList = this.list;
      this.length = this.list.length;
    }
  }
  // this handles checkbox change
  onCheckBoxChange(event, controlName) {
    const control = this.observation.get(controlName)
    event.checked ? control.enable() : control.disable(), control.reset();

  }

  correctionNeeded(): boolean {
    let correctionNeeded = false;
    Object.keys(this.approval.controls).forEach(key => {
      if (this.approval.get(key).value) {
        correctionNeeded = true;
      }
    });
    return correctionNeeded;
  }
  async approveForm(formulario_captura_id) {
    const hashRequestFormularioCaptura = await this.assetService.getActive(formulario_captura_id).toPromise();
    this.formData.forEach(async row => {
      const hashRequest = await this.assetDataService.getFormularioCapturaCampo(row.formulario_captura_campo_id).toPromise();
      hashRequest.formulario_captura_campo_aprobado = !this.approval.get(row.formulario_campo_nombre).value

      this.assetDataService.updateFormularioCapturaCampo(row.formulario_captura_campo_id, hashRequest).subscribe();
    })

    if (this.correctionNeeded()) {
      hashRequestFormularioCaptura.formulario_captura_estado_captura = 'Rechazado'
      console.log('hay que hacer correcciones')

    } else {
      hashRequestFormularioCaptura.formulario_captura_estado_captura = 'Aprobado'
      console.log('formulario aprobado')
    }
    this.assetService.updateActive(formulario_captura_id, hashRequestFormularioCaptura).subscribe(response => { console.log(response) })
  }

  setClass(estado_captura) {
    switch (estado_captura) {
      case 'Creado':
        return 'blue'

      case 'Aprobado':
        return 'green'

      case 'Rechazado':
        return 'red'

      case 'Corregido':
        return 'blue'
    }
  }
}
