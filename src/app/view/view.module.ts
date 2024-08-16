import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";

import { MapViewComponent } from './components/map-view/map-view.component';
import { PanoramicViewComponent } from './components/panoramic-view/panoramic-view.component';
import { DemoViewComponent } from './components/demo-view/demo-view.component';

import { MapService } from './services/map.service';
import { MaterialModule } from '../material/material.module';
import { WidgetsModule } from "../widgets/widgets.module";

@NgModule({ declarations: [DemoViewComponent, MapViewComponent, PanoramicViewComponent],
    exports: [
        DemoViewComponent,
        MapViewComponent,
        PanoramicViewComponent,
    ], imports: [CommonModule,
        MatGridListModule,
        MaterialModule,
        WidgetsModule], providers: [
        MapService,
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class ViewModule { }
