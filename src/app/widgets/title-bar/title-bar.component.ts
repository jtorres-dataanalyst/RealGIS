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
  @Output() minimizeDialog: EventEmitter<void> = new EventEmitter<void>();
  @Output() maximizeDialog: EventEmitter<void> = new EventEmitter<void>();

  isMinimized: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<any>,) {
  }

  ngOnInit(): void {
  }

  closeDialog() {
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

}
