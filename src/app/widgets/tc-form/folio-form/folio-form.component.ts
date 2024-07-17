import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-folio-form',
  templateUrl: './folio-form.component.html',
  styleUrls: ['./folio-form.component.css']
})
export class FolioFormComponent {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 
    //console.log(data);
  }  

}
