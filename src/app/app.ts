import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';

//hlavni kod aplikace
@Component({
  selector: 'app-root',
  standalone: false,
  //imports: [RouterOutlet],
  templateUrl: './app.html',
  //template: `<p> APP-ROOT </p>`,
  styleUrl: './app.css'
})

export class MainApp {
  protected readonly title = 'angular-FE-nefunkcni'; //signal('angular-FE-nefunkcni');
}
