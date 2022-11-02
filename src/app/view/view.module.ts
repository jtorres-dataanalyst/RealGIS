import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatGridListModule} from '@angular/material/grid-list';
import { HttpClientModule} from "@angular/common/http";

import { ViewMapComponent } from './components/view-map/view-map.component';
import { ViewPanoramicComponent } from './components/view-panoramic/view-panoramic.component';

import { MapService } from './services/map.service';
import { MaterialModule } from '../material/material.module';
import { WidgetsModule } from "../widgets/widgets.module";

@NgModule({
    declarations: [ViewMapComponent, ViewPanoramicComponent],
    imports: [
        CommonModule,
        MatGridListModule,
        MaterialModule,
        HttpClientModule,
        WidgetsModule      
    ],
    providers: [
        MapService
    ],
    exports: [
        ViewMapComponent,
        ViewPanoramicComponent,
        
    ]
})
export class ViewModule { }
