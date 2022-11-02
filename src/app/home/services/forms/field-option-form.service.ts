import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { FieldOptionForm } from '../../entities/forms/field-option-form';
import { environment } from "../../../../environments/environment";

@Injectable({
  providedIn: 'root'
})

export class FieldOptionFormService {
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

  // HttpClient API get() method => Fetch FieldOptionForm list
  getFieldOptionForms(): Observable<FieldOptionForm> {
    return this.http.get<FieldOptionForm>(this.apiURL + '/getformulariocampoopcion')
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  // HttpClient API get() method => Fetch form
  getFieldOptionForm(id): Observable<FieldOptionForm> {
    return this.http.get<FieldOptionForm>(this.apiURL + '/formulariocampoopcion/' + id)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }

  // HttpClient API post() method => Create form
  createFieldOptionForm(fieldOptionForm): Observable<FieldOptionForm> {
    return this.http.post<FieldOptionForm>(this.apiURL + '/formulario_campo_opcion/0', JSON.stringify(fieldOptionForm), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  // HttpClient API put() method => Update form
  updateFieldOptionForm(id, fieldOptionForm): Observable<FieldOptionForm> {
    return this.http.put<FieldOptionForm>(this.apiURL + '/formulario_campo_opcion/' + id, JSON.stringify(fieldOptionForm), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  // HttpClient API delete() method => Delete form
  deleteFieldOptionForm(id) {
    return this.http.delete<FieldOptionForm>(this.apiURL + '/formulario_campo_opcion/' + id, this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }

  // Error handling
  handleError(error) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      // Get client-side error
      errorMessage = error.error.message;
    } else {
      // Get server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    window.alert(errorMessage);
    return throwError(errorMessage);
  }
}

