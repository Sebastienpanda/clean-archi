import {Observable} from 'rxjs';
import {Film} from '../models/film.model';

export interface GetFilmGateway {
    getFilm(url: string): Observable<Film>
    getFilmsByUrls(urls: string[]): Observable<Film[]>
}
