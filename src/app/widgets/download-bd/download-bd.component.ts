import { Component } from '@angular/core';
import { environment } from "../../../environments/environment"

@Component({
  selector: 'app-download-bd',
  templateUrl: './download-bd.component.html',
  styleUrls: ['./download-bd.component.css']
})
export class DownloadBdComponent {
  bdUrl: string = environment.bdUrl;

  descargarArchivo() {
    const link = document.createElement('a');
    link.href = this.bdUrl;
    link.download = 'GEORREFERENCIACION PRIORITARIOS.csv'; 
    link.click();
  }
  
}
