import { NgModule } from '@angular/core';
//import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { MainApp } from './app';
import { PnastatList } from './components/pnastat-list/pnastat-list';
import { PnastatDetails } from './components/pnastat-details/pnastat-details';
//import { Component } from '../../node_modules/@angular/compiler/index';

@NgModule({
  declarations: [
    MainApp,
    PnastatList,
    PnastatDetails 
   ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
/*    MainApp,
    PnastatList */
  ],
  providers: [],
  bootstrap: [MainApp]
})

export class AppModule { 
  ngDoBootstrap() {

  }
}