import { Component, OnInit, Input } from '@angular/core';
import { MatDialog ,MatDialogRef} from "@angular/material/dialog";

@Component({
  selector: 'app-title-bar',
  templateUrl: './title-bar.component.html',
  styleUrls: ['./title-bar.component.css']
})
export class TitleBarComponent implements OnInit {
  @Input() title: string;
  @Input() icon: string;
  @Input() styleBar: string;

  constructor(protected dialog: MatDialog,
    public dialogRef: MatDialogRef<any>,) {
    
   }

  ngOnInit(): void {
  }

  closeDialog(){
    this.dialogRef.close();    
  }

}
