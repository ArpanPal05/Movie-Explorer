import { Component, input , inject} from '@angular/core';
import { Movie } from '../../models/movie';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-card',
  imports: [],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {
  
  movie = input.required<Movie>();

  private router = inject(Router);

  viewDetails(){

    this.router.navigate([
        '/movie',
        this.movie().id
    ]);

}
}
