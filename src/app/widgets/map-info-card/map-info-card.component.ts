import { Component, Inject, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-map-info-card',
  templateUrl: './map-info-card.component.html',
  styleUrls: ['./map-info-card.component.css']
})
export class MapInfoCardComponent implements OnInit, OnDestroy {
  isMinimized: boolean = false;
  isDownload: boolean = false;

  @ViewChild('formTC') formTC!: ElementRef;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 
    console.log("Data: ", data);
  }

  ngOnInit(): void {

  }

  ngOnDestroy() {
    
  }

  onMinimize() {
    this.isMinimized = true;
  }

  onMaximize() {
    this.isMinimized = false;
  }    

  onClose() {

  }

}
