import { Component, OnInit, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PanoramicService } from '../../services/panoramic.service';
import { ModalComponent } from '../../../home/components/modal/modal.component';
import { ModalRemoveComponent } from '../../../home/components/modal-remove-active/modal-remove.component';
import { MapService } from "../../services/map.service";

declare function embedpano(params): any;

@Component({
  selector: 'app-view-panoramic',
  templateUrl: './view-panoramic.component.html',
  styleUrls: ['./view-panoramic.component.css']
})
export class ViewPanoramicComponent implements OnInit {

  loaded: Boolean;

  constructor(protected panoramicService: PanoramicService, protected  dialog: MatDialog, protected mapService: MapService) { }

  ngOnInit() {
    if(!document.getElementById("krpanoSWFObject")){
      embedpano({swf: './assets/panoramic/tour.swf', xml: './assets/panoramic/tour.xml ',
                target: 'pano', html5: 'only', mobilescale: 1.0, passQueryParameters: true,
                onready: this.panoramicReady, panoramicService: this.panoramicService, mapService: this.mapService,dialog: this.dialog});
    };
  }

  panoramicReady(panoramic) {
    
    this.panoramicService.setPanoramic(panoramic);
    this.mapService.addMarkers(panoramic);
    panoramic.set('events.onclick', function() {
      if (this.panoramicService.getCreateActive()) {
        this.panoramicService.addActive(this.dialog, ModalComponent, ModalRemoveComponent);
        this.panoramicService.setCreateActive(false);
      }
    }.bind(this));

    panoramic.set('events.onloadcomplete', function() {
      if (!this.loaded) {
        this.loaded = true;
      }
    }.bind(this));

    panoramic.set('events.onxmlcomplete', function() {
      this.panoramicService.addPoints(this.dialog, ModalRemoveComponent);
      if (!this.loaded) {
        this.loaded = true;
      }
    }.bind(this));

  }
  // tslint:disable-next-line: use-lifecycle-interface
  ngOnDestroy() {
  }
}
