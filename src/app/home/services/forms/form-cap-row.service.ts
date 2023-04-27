import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { FormCapRow } from '../../entities/forms/form-cap-row';

@Injectable({
  providedIn: 'root'
})
export class FormCapRowService {
  // Define API
  apiURL = environment.apiUrl;

  constructor(private http: HttpClient) { }
  /*========================================
 CRUD Methods for consuming RESTful API
 =========================================*/
  // Http Options
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  getFormularioCapturaCampo(formulario_captura_campo_id): Observable<FormCapRow> {
    return this.http.get<FormCapRow>(this.apiURL + '/formulario_captura_campo/' + formulario_captura_campo_id)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }


  getFormularioCapturaCampoByFormId(formulario_captura_id): Observable<[FormCapRow]> {
    return this.http.post<[FormCapRow]>(this.apiURL + '/getformulario_captura_campo', JSON.stringify(formulario_captura_id), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }

  createCapture(capture): Observable<FormCapRow> {
    return this.http.post<FormCapRow>(this.apiURL + '/formulario_captura_campo/0', JSON.stringify(capture), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }

  // this updates the formulario_captura_campo table 
  updateFormularioCapturaCampo(id, updateData): Observable<FormCapRow> {
    return this.http.put<FormCapRow>(this.apiURL + '/formulario_captura_campo/' + id, JSON.stringify(updateData), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }

  // Error handling
  handleError(error) {
    let errorMessage = 'Intente nuevamente';
    if (error.error instanceof ErrorEvent) {
      // Get client-side error
      errorMessage = error.error.message;
    } else {
      // Get server-side error
      errorMessage = `Codigo Error (captura): ${error.status} Message: ${error.message}`;
    }
    window.alert(errorMessage);
    return throwError(errorMessage);
  }
}
