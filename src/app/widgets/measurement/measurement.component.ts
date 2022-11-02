import { Component, OnInit } from '@angular/core';
import Measurement from "@arcgis/core/widgets/Measurement";
import { MapService } from "../../view/services/map.service";

@Component({
  selector: 'app-measurement',
  templateUrl: './measurement.component.html',
  styleUrls: ['./measurement.component.css']
})
export class MeasurementComponent implements OnInit {

  measurementWidget = new Measurement();

  constructor(protected mapService: MapService) { }

  ngOnInit(): void {
    document.getElementById("DialogMeasurement").setAttribute("style", "transform: none;padding: 0px;height: auto;width: auto;position: absolute;left: 1%;top: 30%;");
    this.measurementWidget.view = this.mapService.getViewMap();
    this.measurementWidget.areaUnit = "metric";
    this.measurementWidget.linearUnit = "metric";
    this.measurementWidget.container = 'measurementWidget';
  }

  measureDistance(){
    this.measurementWidget.activeTool = "distance";
  }

  measureArea(){
    this.measurementWidget.activeTool = "area";
  }

  

}
