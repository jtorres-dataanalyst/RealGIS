import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-mueble-form',
  templateUrl: './mueble-form.component.html',
  styleUrls: ['./mueble-form.component.css']
})
export class MuebleFormComponent {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 
    console.log(data);
  }  

}
