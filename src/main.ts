import {bootstrapApplication} from '@angular/platform-browser';
import {appConfig} from './app/app.config';
import {App} from './app/app';

// Llama a la función al inicio de tu app (ej. en el bootstrap de Angular)
bootstrapApplication(App, appConfig)
  .then(()=> {
    console.log('Aplicación Angular iniciada.');

  })
  .catch((err) => console.error(err));
