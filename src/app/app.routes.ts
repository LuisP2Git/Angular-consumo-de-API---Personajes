import { Routes } from '@angular/router';

import { RickListComponent } from '@app/app/pages/rick/list/list';
import { RickDetailComponent } from '@app/app/pages/rick/detail/detail';

import { SimpsonsListComponent } from '@app/app/pages/simpsons/list/list';
import { SimpsonsDetailComponent } from '@app/app/pages/simpsons/detail/detail';

import { DragonListComponent } from '@app/app/pages/dragon/list/list';
import { DragonDetailComponent } from '@app/app/pages/dragon/detail/detail';

export const routes: Routes = [
  // RICK AND MORTY
  { path: 'rick', component: RickListComponent },
  { path: 'rick/:id', component: RickDetailComponent },

  // SIMPSONS
  { path: 'simpsons', component: SimpsonsListComponent },
  { path: 'simpsons/:id', component: SimpsonsDetailComponent },

  // DRAGON BALL
  { path: 'dragon', component: DragonListComponent },
  { path: 'dragon/:id', component: DragonDetailComponent },

  // REDIRECCIÓN POR DEFECTO
  { path: '', redirectTo: 'rick', pathMatch: 'full' },
  { path: '**', redirectTo: 'rick' }
];
