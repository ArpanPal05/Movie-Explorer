import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

 private http = inject(HttpClient);

  movies = signal<Movie[]>([]);

  loading = signal(false);

  error = signal('');



  loadPopularMovies() {

    this.loading.set(true);

    this.http.get<any>(

        `${environment.tmdbBaseUrl}/movie/popular?api_key=${environment.tmdbApiKey}`

    ).subscribe({

        next: (response) => {

            this.movies.set(response.results);

            this.loading.set(false);

        },

        error: () => {

            this.error.set('Unable to load movies');

            this.loading.set(false);

        }

    });

  }


  getMovieById(id: number) {
    return this.movies().find(movie => movie.id === id);
  }

}