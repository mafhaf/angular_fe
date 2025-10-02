import { Component, OnInit, Input } from '@angular/core';
import { NgModule } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Pnastat } from '../../models/pnastat.model';
//definice funkci pro ziskavani dat z BE, URL na BE
import { PnastatService } from '../../services/pnastat.service';

@Component({
  selector: 'app-pnastat-details',
  standalone: false,
 // imports: [],
  templateUrl: './pnastat-details.html',
  styleUrl: './pnastat-details.css'
})

export class PnastatDetails  implements OnInit {
  @Input() viewMode = false; //var z rodice (pnastat-list)

  //var z rodice (pnastat-list) //inicializace recordu Pnastat ???
  @Input() currentPnastat: Pnastat = { 
    id_hladiny: -1, 
    hladina_u: '0.4',
    zobraz: '0',
    popis: ''
  };

  message = '';

  constructor(
    private pnastatService: PnastatService,
    private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    if (!this.viewMode) {
      this.message = '';
      this.getPnastat(this.route.snapshot.params["id"]);
    }
  }

  getPnastat(id: string): void {
    this.pnastatService.get(id)
      .subscribe({
        next: (data) => {
          this.currentPnastat = data;
          console.log(data);
        },
        error: (e) => console.error(e)
      });
  }

/*
  updatePublished(status: boolean): void {
    const data = {
      title: this.currentTutorial.title,
      description: this.currentTutorial.description,
      published: status
    };

    this.message = '';

    this.tutorialService.update(this.currentTutorial.id, data)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.currentTutorial.published = status;
          this.message = res.message ? res.message : 'The status was updated successfully!';
        },
        error: (e) => console.error(e)
      });
  }

  updateTutorial(): void {
    this.message = '';

    this.tutorialService.update(this.currentTutorial.id, this.currentTutorial)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.message = res.message ? res.message : 'This tutorial was updated successfully!';
        },
        error: (e) => console.error(e)
      });
  }

  deleteTutorial(): void {
    this.tutorialService.delete(this.currentTutorial.id)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['/tutorials']);
        },
        error: (e) => console.error(e)
      });
  }*/
}
