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
  myForms: any;
  saleData = [
    { name: "Mobiles", value: 105000 },
    { name: "Laptop", value: 55000 },
    { name: "AC", value: 15000 },
    { name: "Headset", value: 150000 },
    { name: "Fridge", value: 20000 }
  ];
  constructor(private assetService: AssetService,
    private loginService: LoginService,) { }

  async ngOnInit() {
    const data = await this.assetService.getAllActives().toPromise();
    const filterData = data.filter(e => e.usuario_realgisid === this.loginService.getuserId() && e.formulario_id === environment.formId)

    let chartData = [
      { name: "Creado", value: 0 },
      { name: "Aprobado", value: 0 },
      { name: "Rechazado", value: 0 },
      { name: "Corregido", value: 0 },
    ];

    filterData.forEach(e => {
      const stateName = e.formulario_captura_estado_captura;
      const index = chartData.findIndex((item) => item.name === stateName);

      chartData[index].value ++
    })

    console.log(chartData)
    this.myForms = data.filter(e => e.usuario_realgisid === this.loginService.getuserId() && e.formulario_id === environment.formId)
  }

  onPieSliceSelect(event) {
    console.log(event)
  }
}
