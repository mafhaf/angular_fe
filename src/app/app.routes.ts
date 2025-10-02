import { Routes } from '@angular/router';
import { PnastatList } from './components/pnastat-list/pnastat-list';
//import { TutorialDetailsComponent } from './components/tutorial-details/tutorial-details.component';
//import { AddTutorialComponent } from './components/add-tutorial/add-tutorial.component';

export const routes: Routes = [
    { path: '', redirectTo: 'pnastat', pathMatch: 'full' },
    { path: 'pnastat', component: PnastatList }
    //{ path: 'tutorials/:id', component: TutorialDetailsComponent },
    //{ path: 'add', component: AddTutorialComponent }
  ];