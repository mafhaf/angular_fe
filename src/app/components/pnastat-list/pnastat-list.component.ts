import { Component, OnInit } from '@angular/core';
import { Pnastat } from '../../models/pnastat.model';
import { PnastatService } from '../../services/pnastat.service';

@Component({
  selector: 'app-pnastat-list',
  standalone: false,
  //templateUrl: './pnastat-list.html'
  template: `
  <div class="list row">
  <div class="col-md-8">
    <div class="input-group mb-3">
      <input type="text" class="form-control" placeholder="Search by title" />
      <div class="input-group-append">
        <button
          class="btn btn-outline-secondary"
          type="button" > Search </button>
      </div>
    </div>
  </div>
  <div class="col-md-6">
    <h4>PNA_STAT List</h4>
    <ul class="list-group">
        <li
        class="list-group-item"
        *ngFor="let pnastat of pnastats; let i = index"
        [class.active]="i == currentdt"
      >  {{ pnastat.dtStart }}
      </li>
    </ul>

    <!--<button class="m-3 btn btn-sm btn-danger" (click)="removeAllTutorials()">
      Remove All
    </button> -->
  </div>
  <!--
  <div class="col-md-6">
    <app-tutorial-details
      [viewMode]="true"
      [currentTutorial]="currentTutorial"
    ></app-tutorial-details>
  </div> -->
</div>
  `,
  styleUrls: ['./pnastat-list.css']
})
export class PnastatListComponent implements OnInit {

  pnastats?: Pnastat[]; //pole modelů (rekordů)
  currentPnastat: Pnastat = {}; //jeden rekord
  currentdt = -1;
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
          console.log(data);
        },
        error: (e) => console.error(e)
      });
  }

  refreshList(): void {
    this.retrievePnastats();
    this.currentPnastat = {};
    this.currentdt = -1;
  }
/*
  setActiveTutorial(tutorial: Tutorial, index: number): void {
    this.currentTutorial = tutorial;
    this.currentIndex = index;
  }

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
