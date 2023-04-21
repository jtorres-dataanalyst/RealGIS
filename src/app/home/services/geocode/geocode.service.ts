import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GeocodeService {

  constructor(private http: HttpClient) { }

  geocodeAddress(address: string) {
    const params = new HttpParams()
      .set('f', "json")
      .set('city', "Riohacha")
      .set('address', address)
      .set('category', "Address")
      .set('countryCode', "COL")
      .set('sourceCountry', "COL")
      .set('maxLocations', 3);

    const url = "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates";
    return this.http.get(url, { params });
  }
}
