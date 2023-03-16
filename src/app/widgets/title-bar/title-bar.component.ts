import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { MatDialogRef } from "@angular/material/dialog";
import { environment } from 'src/environments/environment';
import { HomeComponent } from 'src/app/home/components/home/home.component';

@Component({
  selector: 'app-title-bar',
  templateUrl: './title-bar.component.html',
  styleUrls: ['./title-bar.component.css'],
  
})
export class TitleBarComponent implements OnInit {
  @ViewChild('boundary') boundaryRef: HomeComponent;
  @Input() title: string;
  @Input() icon: string;

  projectEnvironment = environment;

  constructor(
    public dialogRef: MatDialogRef<any>,) {
  }

  ngOnInit(): void {
  }

  closeDialog() {
    this.dialogRef.close();
  }

}
