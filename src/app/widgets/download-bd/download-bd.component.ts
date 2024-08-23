import { Component } from '@angular/core';
import { environment } from "../../../environments/environment";
import { MapService } from '../../view/services/map.service';
import * as XLSX from 'xlsx';
import * as Papa from 'papaparse';
import FeatureLayer from "@arcgis/core/layers/FeatureLayer";

@Component({
  selector: 'app-download-bd',
  templateUrl: './download-bd.component.html',
  styleUrls: ['./download-bd.component.css']
})
export class DownloadBdComponent {
  bdUrl: string = environment.bdUrl;
  isMinimized: boolean = false;

  constructor(private mapService: MapService) {}

  onMinimize() {
    this.isMinimized = true;
  }

  onMaximize() {
    this.isMinimized = false;
  }

  descargarArchivo(tipo: string) {
    const view = this.mapService.getViewMap();
    const verificadosLayer = view.map.allLayers.find(layer => layer.title === 'Georreferenciados') as FeatureLayer;
  
    if (verificadosLayer) {
      const allFeatures = [];
      const query = verificadosLayer.createQuery();
      query.returnGeometry = false;
      query.outFields = ["*"];
      query.where = "latitud <> 0";
      
      const fetchRecords = (start) => {
        query.start = start;
        query.num = 200; // 
  
        return verificadosLayer.queryFeatures(query).then((response) => {
          allFeatures.push(...response.features.map(feature => feature.attributes));
          if (response.features.length === query.num) {
            return fetchRecords(start + query.num);
          } else {
            return allFeatures;
          }
        });
      };
  
      fetchRecords(0).then((features) => {
        if (tipo === 'csv') {
          this.downloadCSV(features);
        } else if (tipo === 'xlsx') {
          this.downloadXLSX(features);
        }
      }).catch(error => {
        console.error('Error querying features:', error);
      });
    }
  }

  downloadCSV(data: any) {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'Verificados.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  downloadXLSX(data: any) {
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'Verificados');
  }

  saveAsExcelFile(buffer: any, fileName: string) {
    const data: Blob = new Blob([buffer], {type: 'application/octet-stream'});
    const link = document.createElement('a');
    const url = URL.createObjectURL(data);
    link.href = url;
    link.setAttribute('download', `${fileName}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
