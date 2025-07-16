import { Component } from '@angular/core';
import { MapService } from "../../view/services/map.service";
import Point from "@arcgis/core/geometry/Point";
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';
import SpatialReference from "@arcgis/core/geometry/SpatialReference";
import Graphic from '@arcgis/core/Graphic';
import * as projection from "@arcgis/core/geometry/projection"; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-search-coordinates',
  templateUrl: './search-coordinates.component.html',
  styleUrl: './search-coordinates.component.css'
})
export class SearchCoordinatesComponent {
  coordsForm!: FormGroup;
  public view: any = null;

  get isGeographic(): boolean {
    return this.coordsForm.get('type')?.value === 'geograficas';
  }  

  constructor(
    protected mapService: MapService,
    private readonly fb: FormBuilder) { }

  ngOnInit(): void {
    this.view = this.mapService.getViewMap();
    this.view.graphics.removeAll();
    this.coordsForm = this.fb.group({
      type: ['geograficas'],
      x: ['', []],
      y: ['', []]
    });

    this.updateValidators();    
  }

  ngOnDestroy() {
    this.view.graphics.removeAll();
  }

  async onSubmit(): Promise<void> {
    if (this.coordsForm.valid) {
      const { type, x, y } = this.coordsForm.value;
      if (type === 'geograficas') {
        this.searchFeatures(y, x)
      } else {
        const resultado = await this.convertirCoordenadas(x, y);
        if (resultado) {
          this.searchFeatures(resultado.lat, resultado.lng)
        } else {
          console.error('No se pudo convertir las coordenadas planas.');
        }
      }
    }
  }

  searchFeatures(latitude: any, longitude: any): void {
    const point = new Point({ longitude: longitude, latitude: latitude, spatialReference: { wkid: 4326 } });
    this.view.goTo({
      target: point,
      zoom: 16
    }, 
    {
      duration: 1000,
      easing: "ease-in-out"
    }).catch((err) => {
      console.error("Error al hacer zoom:", err);
    }).then(() => {
      this.addMarker(point);
    });
  }

  addMarker(point: Point): void {
    this.view.graphics.removeAll();
    const markerSymbol = new SimpleMarkerSymbol({
      color: '#216e4d',
      size: 8,
      outline: {
        color: '#00ffff',
        width: 1
      }
    });

    const pointGraphic = new Graphic({
      geometry: point,
      symbol: markerSymbol
    });

    this.view.graphics.add(pointGraphic);
  }  

  updateValidators(): void {
    this.coordsForm.patchValue({ x: '', y: '' });
    if (this.isGeographic) {
      this.coordsForm.get('x')?.setValidators([Validators.required, Validators.min(-180), Validators.max(180)]);
      this.coordsForm.get('y')?.setValidators([Validators.required, Validators.min(-90), Validators.max(90)]);
    } else {
      this.coordsForm.get('x')?.setValidators([Validators.required, Validators.min(100000), Validators.max(10000000)]);
      this.coordsForm.get('y')?.setValidators([Validators.required, Validators.min(100000), Validators.max(10000000)]);
    }

    this.coordsForm.get('x')?.updateValueAndValidity();
    this.coordsForm.get('y')?.updateValueAndValidity();
  }  

  async convertirCoordenadas(x: number, y: number): Promise<{ lat: number; lng: number } | null> {
    await projection.load();
  
    const puntoPlanas = new Point({
      x,
      y,
      spatialReference: new SpatialReference({ wkid: 32618 }) // UTM zona 18N, por ejemplo
    });
  
    const puntoGeografico = projection.project(puntoPlanas, new SpatialReference({ wkid: 4326 })) as Point;
  
    if (puntoGeografico) {
      return { lat: puntoGeografico.latitude, lng: puntoGeografico.longitude };
    }
  
    return null;
  }
}