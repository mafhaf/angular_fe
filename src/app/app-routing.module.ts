//routovani URL aplikace
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PnastatList } from './components/pnastat-list/pnastat-list';
import { PnastatDetails } from './components/pnastat-details/pnastat-details';
//import { AddTutorialComponent } from './components/add-tutorial/add-tutorial.component';

const routes: Routes = [
  { path: '', redirectTo: 'pnastat', pathMatch: 'full' },
  { path: 'pnastat', component: PnastatList },
  { path: 'pnastat/:id', component: PnastatDetails },
  //{ path: 'add', component: AddTutorialComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash: true})], //{useHash: true} pro pouziti "#" v href
  exports: [RouterModule]
})
export class AppRoutingModule { }
