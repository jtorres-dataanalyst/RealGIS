import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { ObjectType } from '../../entities/forms/object-type';
import { environment } from "../../../../environments/environment";

@Injectable({
  providedIn: 'root'
})

export class SubscriberService {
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

  // HttpClient API get() method => Fetch forms list
  getSuscriptores(): Observable<ObjectType> {
    return this.http.get<ObjectType>(this.apiURL + '/getsuscriptor')
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  // HttpClient API get() method => Fetch form
  getSuscriptor(id): Observable<ObjectType> {
    return this.http.get<ObjectType>(this.apiURL + '/suscriptor/' + id)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }

  // HttpClient API post() method => Create form
  createSuscriptor(suscriptor): Observable<ObjectType> {
    return this.http.post<ObjectType>(this.apiURL + '/suscriptor/0', JSON.stringify(suscriptor), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  // HttpClient API put() method => Update form
  updateSuscriptor(id, suscriptor): Observable<ObjectType> {
    return this.http.put<ObjectType>(this.apiURL + '/suscriptor/' + id, JSON.stringify(suscriptor), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  // HttpClient API delete() method => Delete form
  deleteSuscriptor(id) {
    return this.http.delete<ObjectType>(this.apiURL + '/suscriptor/' + id, this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }

  getActividadesEconomicas(){
  return this.http.get(this.apiURL + '/getciiu')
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
