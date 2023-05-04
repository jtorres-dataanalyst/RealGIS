import { Component, OnInit } from '@angular/core';
import { AssetService } from 'src/app/home/services/forms/form-cap.service';
import { LoginService } from 'src/app/home/services/login/login.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  chartData: any;
  myForms: any[];
  filteredForms: any[];
  showList: boolean = false;
  displayedColumns: string[] = ['NIC', 'Estado'];
  currentView: string;

  constructor(private assetService: AssetService,
    private loginService: LoginService,) { }

  async ngOnInit() {
    const data = await this.assetService.getAllActives().toPromise();
    this.myForms = data.filter(e => e.usuario_realgisid === this.loginService.getuserId() && e.formulario_id === environment.formId)
    this.filteredForms = this.myForms;
    let chartData = [
      { name: "Creado", value: 0 },
      { name: "Aprobado", value: 1 },
      { name: "Rechazado", value: 1 },
      { name: "Corregido", value: 1 },
    ];

    this.myForms.forEach(e => {
      const stateName = e.formulario_captura_estado_captura;
      const index = chartData.findIndex((item) => item.name === stateName);

      chartData[index].value++;
    })

    this.chartData = chartData
  }

  onPieSliceSelect(event) {
    this.filteredForms = this.myForms.filter(e => e.formulario_captura_estado_captura === event.name);
    this.currentView = event.name;
    console.log(this.filteredForms)
  }

  displayListClick() {
    this.showList = !this.showList
  }

  selectedForm(row) {
    console.log(row)
  }

}
