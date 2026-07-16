import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-details',
  imports: [],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails {
  private route = inject(ActivatedRoute);

  private movieService = inject(MovieService);

  movieId = Number(
    this.route.snapshot.paramMap.get('id')
  );

  movie = this.movieService.getMovieById(
    this.movieId
  );
}
