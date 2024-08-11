import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DbtablesService {
  // Define API and token
  private apiURL = 'http://localhost:4000';
  private token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiQ2VzYXJSZXZlbG8iLCJpZCI6IjU0IiwiaWF0IjoxNzIzNDA2MTk2fQ.hLDzoR-o0-IC4EJVBrV93JRotaI1HW8Th06Aj-aIzgs';

  constructor(private http: HttpClient) { }

  /*========================================
  CRUD Methods for consuming RESTful API
  =========================================*/
  // Http Options
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + this.token
    })
  };  

  // HttpClient API get() method => Fetch muebles by predio_cedcat
  getMueblesPredio(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/mueblesPredio/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  // HttpClient API get() method => Fetch tipo mueble by id_tipo_mueble 
  getTipoMueble(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/tipoMueble/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  // HttpClient API get() method => Fetch condición mueble by id_condicion_mueble
  getCondicionMueble(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/condicionMueble/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  // HttpClient API get() method => Fetch movimiento mueble by mueble_predio_id
  getMovimientoMueble(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/movimientoMueble/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  // HttpClient API get() method => Fetch movimiento by id_movimiento
  getMovimiento(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/movimiento/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }  

  // HttpClient API get() method => Fetch tipo movimiento by id_tipo_movimiento
  getTipoMovimiento(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/tipoMovimiento/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  // HttpClient API get() method => Fetch proveedor by id_proveedor
  getProveedor(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/proveedor/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }

  // HttpClient API get() method => Fetch tipo proveedor by id_tipo_proveedor
  getTipoProveedor(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/tipoProveedor/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }  
  
  // HttpClient API get() method => Fetch soporte movimiento by id_movimiento
  getSoporteMovimiento(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/soporteMovimiento/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  // HttpClient API get() method => Fetch tipo soporte movimiento by id_tipo_soporte_movimiento
  getTipoSoporteMovimiento(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/tipoSoporteMovimiento/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }  
  
  // HttpClient API get() method => Fetch foto mueble by mueble_predio_id
  getFotoMueble(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/fotoMueble/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  // HttpClient API get() method => Fetch avaluo mueble by mueble_predio_id
  getAvaluoMueble(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/avaluoMueble/' + id, this.httpOptions)
    .pipe(
      retry(1),
      catchError(this.handleError)
    );
  }
  
  // HttpClient API get() method => Fetch tipo avaluo by id_tipo_avaluo
  getTipoAvaluo(id: string): Observable<any> {
    return this.http.get<any>(this.apiURL + '/tipoAvaluo/' + id, this.httpOptions)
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