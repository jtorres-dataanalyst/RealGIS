import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError, forkJoin } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DbtablesService {
  // Define API and token
  //private apiURL = 'http://localhost:4000';
  private apiURL = 'https://www.realidad5.com';
  private token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiQ2VzYXJSZXZlbG8iLCJpZCI6IjU0IiwiaWF0IjoxNzIzNDA2MTk2fQ.hLDzoR-o0-IC4EJVBrV93JRotaI1HW8Th06Aj-aIzgs';

  constructor(private http: HttpClient) { }

  /*========================================
  CRUD Methods for consuming RESTful API
  =========================================*/
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + this.token
  })
  
  // HttpClient API get() method => Fetch all predios
  predios(): Observable<any> {
    let headers = this.headers;
    return this.http.get<any>(this.apiURL + '/predios', {headers})
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  // HttpClient API get() method => Fetch predios by field and value
  selectPredios(field: string, value: string): Observable<any> {
    let headers = this.headers;
    let params = new HttpParams().set("field",field).set("value", value); 
    
    return this.http.get<any>(this.apiURL + '/selectPredios', {headers, params}) //this.httpOptions
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  // HttpClient API get() method => Fetch muebles by field and value
  selectMuebles(field: string, value: string): Observable<any> {
    let headers = this.headers;
    let params = new HttpParams().set("field",field).set("value", value); 

    return this.http.get<any>(this.apiURL + '/selectMuebles', {headers, params})
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  // HttpClient API get() method => Fetch propietario by predio_id
  getPropietario(id: any): Observable<any> {
    let headers = this.headers;
    return this.http.get<any>(this.apiURL + '/propietario/' + id, {headers})
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }  

  // HttpClient API get() method => Fetch tipo inmueble by predio_id
  getTipoInmueble(id: any): Observable<any> {
    let headers = this.headers;
    return this.http.get<any>(this.apiURL + '/tipoInmueble/' + id, {headers})
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }    

  // HttpClient API get() method => Fetch muebles de inmueble by predio_id
  getMueblesInmueble(id: any): Observable<any> {
    let headers = this.headers;
    return this.http.get<any>(this.apiURL + '/mInmueble/' + id, {headers})
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  // HttpClient API get() method => Fetch data target by field, value and predio_id
  getDataTarget(field: string, value: string, id: any): Observable<any>{
    let headers = this.headers;
    let params = new HttpParams().set("field",field).set("value", value); 
    

    const predio = this.http.get(this.apiURL + '/selectPredios', {headers, params});
    const propietario = this.http.get(this.apiURL + '/propietario/' + id, {headers});
    const tipo = this.http.get(this.apiURL + '/tipoInmueble/' + id, {headers});
    const muebles = this.http.get(this.apiURL + '/mInmueble/' + id, {headers});
  
    return forkJoin([predio, propietario, tipo, muebles])
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }  

  // HttpClient API get() method => Fetch detalle muebles by id_muebles array
  detalleMuebles(id_muebles: string): Observable<any> {
    let headers = this.headers;
    let params = new HttpParams().set("value",id_muebles); 

    return this.http.get<any>(this.apiURL + '/detalleMuebles', {headers, params})
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }  

  // Error handling
  handleError(error: { error: { message: string; }; status: any; message: any; }) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      // Get client-side error
      errorMessage = error.error.message;
    } else {
      // Get server-side error
      errorMessage = `Codigo Error (dbtables): ${error.status}\nMessage: ${error.message}`;
    }
    window.alert(errorMessage);
    return throwError(errorMessage);
  }  

}