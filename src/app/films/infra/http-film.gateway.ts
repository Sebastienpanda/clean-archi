import {GetFilmGateway} from '../domain/gateways/get-film.gateway';
import {inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {forkJoin, Observable} from 'rxjs';
import {Film} from '../domain/models/film.model';

export class HttpFilmGateway implements GetFilmGateway {
    protected readonly _http = inject(HttpClient)

    getFilm(url: string): Observable<Film> {
        return this._http.get<Film>(url)
    }

    getFilmsByUrls(urls: string[]): Observable<Film[]> {
        return forkJoin(urls.map(url => this.getFilm(url)))
    }
}
