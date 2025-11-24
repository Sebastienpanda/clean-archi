import {GetStarshipsGateway} from '../domain/gateways/get-starships.gateway';
import {inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {forkJoin, Observable, of} from 'rxjs';
import {Starship} from '../domain/models/starship.model';

export class HttpStarshipsGateway implements GetStarshipsGateway {
    protected readonly _http = inject(HttpClient)

    getStarshipsByUrls(urls: string[]): Observable<Starship[]> {
        if (urls.length === 0) {
            return of([])
        }
        return forkJoin(urls.map(url => this._http.get<Starship>(url)))
    }
}
