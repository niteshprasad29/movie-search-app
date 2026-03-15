import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Movie } from '../movie.model';
import { YearPipe } from '../year.pipe';
import { RatingPipe } from '../rating.pipe';
import allMovies from '../all-movies.json' assert { type: 'json' };
import googleMovies from '../google-movies.json' assert { type: 'json' };
import movieData from '../movie-data.json' assert { type: 'json' };

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, YearPipe, RatingPipe, RouterLink],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.css'
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | null = null;
  movieInfo: any = null;
  loading = false;
  error = '';

  private route = inject(ActivatedRoute);
  allMoviesData = allMovies;
  googleMoviesData = googleMovies;
  movieData = movieData;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const movieId = Number(id);
      // Find movie from combined list
      const combinedMovies = [...this.allMoviesData, ...this.googleMoviesData];
      this.movie = combinedMovies.find((m: Movie) => m.id === movieId) || null;
      // Detailed info
      this.movieInfo = this.movieData[id as keyof typeof this.movieData] || null;
    }
  }
}
