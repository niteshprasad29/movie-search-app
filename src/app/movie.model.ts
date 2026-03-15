export interface Movie {
  id: number;
  title: string;
  original_title?: string;
  release_date: string;
  poster_path: string;
  image_path?: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  backdrop_path: string;
}

export interface MovieSearchResponse {
  results: Movie[];
  total_results: number;
  total_pages: number;
}

