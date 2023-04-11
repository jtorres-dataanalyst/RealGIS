import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomeModule } from './home/home.module';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/components/home/home.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { getSpanishPaginatorIntl } from './spanish_paginator';
import { MatPaginatorIntl } from '@angular/material/paginator';


const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    }
];

@NgModule({
    declarations: [
        AppComponent
    ],
    imports: [
        BrowserModule,
        HomeModule,
        RouterModule.forRoot(routes),
        ReactiveFormsModule,
        BrowserAnimationsModule,
    ],
    exports: [
        MatSnackBarModule
    ],
    providers: [MatSnackBarModule, { provide: MatPaginatorIntl, useValue: getSpanishPaginatorIntl() }],
    bootstrap: [AppComponent]
})
export class AppModule { }
