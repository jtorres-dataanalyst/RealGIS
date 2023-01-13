import { Component, OnInit } from '@angular/core';
import { HomeComponent } from '../home/home.component';
import { environment } from 'src/environments/environment';


@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {

  date: string

  constructor(
    public homeComponent: HomeComponent,
  ) {this.date = environment.imagesDate}

  ngOnInit() {
  }
}
