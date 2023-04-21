import { Component, OnInit } from '@angular/core';
import { AssetService } from '../../services/forms/form-cap.service';
import { PageEvent } from '@angular/material/paginator';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-table-report',
  templateUrl: './table-report.component.html',
  styleUrls: ['./table-report.component.css']
})
export class TableReportComponent implements OnInit {
  list: any;
  
  // Pagination variables
  pageSize = 10;
  pageIndex = 0;
  length:number
  // Expansion panel variable
  expandedPanel: number | null = null;

  // Method to handle page events
  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
  }
  constructor(protected assetService: AssetService) { }
  async ngOnInit() {
    const data = await this.assetService.getAllActives().toPromise();
    console.log(data)
    // data[0].forEach(element =>{
    //   console.log(element.formulario_id)
    //   if (element.formulario_id === environment.formId){
    //     this.list.push(element)
    //   }
    // })

    this.list = data;
    this.length = this.list.length;
  }

  // Method to toggle the expansion panel
  togglePanel(index: number) {
    this.expandedPanel = this.expandedPanel === index ? null : index;
  }
}
