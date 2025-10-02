/*import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppModule } from './app/app.module';

bootstrapApplication(AppModule, appConfig)
  .catch((err) => console.error(err));
  */

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
//import { platformBrowserDynamic } from '../node_modules/@angular/compiler/index';
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch((error) => console.error(error));
