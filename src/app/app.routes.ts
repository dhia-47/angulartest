import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'acceuil', pathMatch: 'full' },

  {
    path: 'connexion',
    loadComponent: () =>
      import('./components/connexion/connexion').then(m => m.CoonexionComponent)
  },

  {
    path: 'inscription',
    loadComponent: () =>
      import('./components/inscription/inscription').then(m => m.InscriptionComponent)
  },

  {
    path: 'acceuil',
    loadComponent: () =>
      import('./components/acceuil/acceuil').then(m => m.AcceuilComponent)
  },

  { path: '**', redirectTo: 'acceuil' }
];
