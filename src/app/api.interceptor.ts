import { HttpInterceptorFn } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';

export const TMDB_API_KEY = 'YOUR_TMDB_API_KEY_HERE'; // Get free from https://www.themoviedb.org/settings/api (v3)

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  let params = new HttpParams({fromString: req.params.toString()});
  params = params.set('api_key', TMDB_API_KEY);

  const authReq = req.clone({ params });
  return next(authReq);
};

