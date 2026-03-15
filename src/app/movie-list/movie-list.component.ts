import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../movie.service';
import { Movie } from '../movie.model';
import allMovies from '../all-movies.json' assert { type: 'json' };
import googleMovies from '../google-movies.json' assert { type: 'json' };
import { YearPipe } from '../year.pipe';
import { RatingPipe } from '../rating.pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, YearPipe, RatingPipe, RouterLink],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.css'
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];
  loading = false;
  error = '';
  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);
  allMovies = allMovies;
  googleMovies = googleMovies;

  ngOnInit(): void {
    // Load all movies with images immediately 
    this.movies = this.allMovies;
    
    this.route.queryParams.subscribe(params => {
      const query = params['q'];
      if (query) {
        this.searchMovies(query);
      }
    });
  }

  private searchMovies(query: string): void {
    this.loading = true;
    this.error = '';
    this.movieService.searchMovies(query).subscribe({
      next: (response) => {
        this.movies = response.results;
        this.loading = false;
      },
      error: () => {
        // Fallback to local movies on API error
        this.movies = this.allMovies;
        this.loading = false;
      }
    });
  }
}
