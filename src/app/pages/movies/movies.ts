import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { MovieCard } from '../../components/movie-card/movie-card';
import { effect } from '@angular/core';

@Component({
  selector: 'app-movies',
  imports: [
    MovieCard
  ],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  private movieService = inject(MovieService);

  movies = this.movieService.movies;

  loading = this.movieService.loading;

  error = this.movieService.error;

  constructor(){

    this.movieService.loadPopularMovies();

  }

}