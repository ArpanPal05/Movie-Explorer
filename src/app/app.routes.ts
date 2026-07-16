import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Movies } from './pages/movies/movies';
import { MovieDetails } from './pages/movie-details/movie-details';
import { Favorites } from './pages/favorites/favorites';
import { About } from './pages/about/about';

export const routes: Routes = [
    {
    path: '',
    component: Home
  },
  {
    path: 'movies',
    component: Movies
  },
  {
    path: 'movie/:id',
    component: MovieDetails
  },
  {
    path: 'favorites',
    component: Favorites
  },
  {
    path: 'about',
    component: About
  },
  {
    path: '**',
    redirectTo: ''
  }
];
