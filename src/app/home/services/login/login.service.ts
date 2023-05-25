import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { retry, catchError } from "rxjs/operators";
import { environment } from "../../../../environments/environment";
import { AssetService } from 'src/app/home/services/forms/form-cap.service';

@Injectable({
  providedIn: "root",
})
export class LoginService {
  // URL API
  apiURL = environment.apiUrl;
  userId: number;
  userRol: string;
  userName: string;
  userLastname: string;
  settings: Boolean;
  layers: Boolean;
  search: Boolean;
  createActive: Boolean;
  views: Boolean;
  zoom: Boolean;
  mLine: Boolean;
  mPol: Boolean;
  numberOfRejectedForms: number;

  constructor(private http: HttpClient,
    private assetService: AssetService) { }
  httpOptions = {
    headers: new HttpHeaders({
      "Content-Type": "application/json",
    }),
  };

  getuserId() {
    return this.userId;
  }

  getUserRol() {
    return this.userRol;
  }

  setNumberOfRejectedForms(number){
    this.numberOfRejectedForms = number
  }

  getNumberOfRejectedForms(){
    return this.numberOfRejectedForms;
  }
  
  async queryNumberOfRejectedForms(): Promise<number> {
    const userData = await this.assetService.getActivesByUserId({ usuario_realgisIdF: this.userId }).toPromise()
    const filter = userData['SDTformulario_captura'].filter(e => e.formulario_id === environment.formId && e.formulario_captura_apro_digital === 'Rechazado');
    return filter.length;
  }

  login(user: any): Observable<any> {
    return this.http
      .post(this.apiURL + "/getUsuarioRealGis", user)
      .pipe(retry(1), catchError(this.handleError));
  }

  handleError(error) {
    let errorMessage = "";
    if (error.error instanceof ErrorEvent) {
      // Get client-side error
      errorMessage = error.error.message;
    } else {
      // Get server-side error
      errorMessage = `Hay un error en la validacion del usuario debido al servidor!\nCodigo Error: ${error.status}\nMessage: ${error.message}`;
      window.location.reload();
    }
    window.alert(errorMessage);
    return throwError(errorMessage);
  }
}
