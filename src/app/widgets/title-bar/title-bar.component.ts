import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: 'app-title-bar',
  templateUrl: './title-bar.component.html',
  styleUrls: ['./title-bar.component.css']
})
export class TitleBarComponent implements OnInit {
  @Input() title: string;
  @Input() icon: string;
  @Input() logo: string;
  @Input() isDownload: boolean = false;
  @Output() downloadDialog: EventEmitter<void> = new EventEmitter<void>();
  @Output() minimizeDialog: EventEmitter<void> = new EventEmitter<void>();
  @Output() maximizeDialog: EventEmitter<void> = new EventEmitter<void>();
  @Output() closeDialog_: EventEmitter<void> = new EventEmitter<void>();


  isMinimized: boolean = false;
  
  constructor(
    public dialogRef: MatDialogRef<any>,) {
  }

  ngOnInit(): void {
  }

  closeDialog() {
    this.closeDialog_.emit();
    this.dialogRef.close();
  }

  onMinimizeClick() {
    this.minimizeDialog.emit();
    this.isMinimized = true;
  }

  onMaximizeClick() {
    this.maximizeDialog.emit();
    this.isMinimized = false;
  }

  onDownloadClick() {
    this.downloadDialog.emit();
  }  

}
