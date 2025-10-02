import { Component, OnInit } from '@angular/core';
import { NgModule } from '@angular/core';

import { Pnastat } from '../../models/pnastat.model';
//definice funkci pro ziskavani dat z BE, URL na BE
import { PnastatService } from '../../services/pnastat.service';
//import {  } from '../pnastat-details'

@Component({
  selector: 'app-pnastat-list',
  standalone: false,
  templateUrl: './pnastat-list.html',
  /*template: `
  <div class="list row">
  <h1>app/components/pnastat-list.ts</h1>
  </div>
  `,*/
  styleUrls: ['./pnastat-list.css']
})

export class PnastatList implements OnInit {

  pnastats?: Pnastat[]; //pole modelů (rekordů)
  currentPnastat: Pnastat = {}; //jeden rekord
  currentId = -1;
  title = 'Neni';

  constructor(private pnastatService: PnastatService) { }

  ngOnInit(): void {
    this.retrievePnastats();
  }

  retrievePnastats(): void {
    this.pnastatService.getAll()
      .subscribe({
        next: (data) => {
          this.pnastats = data;
          console.log("retrievePnastats()\n"+ JSON.stringify(data, null, 2));
        },
        error: (e) => console.error(e) //zde chyba !
      });
  }

  refreshList(): void {
    this.retrievePnastats();
    this.currentPnastat = {};
    this.currentId = -1;
  }

  setActiveStat(pnastat: Pnastat, index: number): void {
    this.currentPnastat = pnastat;
    this.currentId = index;
  }

/*
  removeAllTutorials(): void {
    this.tutorialService.deleteAll()
      .subscribe({
        next: (res) => {
          console.log(res);
          this.refreshList();
        },
        error: (e) => console.error(e)
      });
  }

  searchTitle(): void {
    this.currentTutorial = {};
    this.currentIndex = -1;

    this.tutorialService.findByTitle(this.title)
      .subscribe({
        next: (data) => {
          this.tutorials = data;
          console.log(data);
        },
        error: (e) => console.error(e)
      });
  }
*/
}
