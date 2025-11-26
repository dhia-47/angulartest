import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app/app.routes';
import { importProvidersFrom } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

// Dynamically import the root component
import('./app/app').then(({ App }) => {
  bootstrapApplication(App, {
    providers: [
      provideRouter(routes),
      provideAnimations(),
      importProvidersFrom(MatIconModule)
    ]
  }).catch(err => console.error(err));
});
