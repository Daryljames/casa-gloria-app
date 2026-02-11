import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { Header } from './app/header/header';

bootstrapApplication(Header, appConfig)
  .catch((err) => console.error(err));
