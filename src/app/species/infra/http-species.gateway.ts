import {GetSpeciesGateway} from '../domain/gateways/get-species.gateway';
import {inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {forkJoin, Observable, of} from 'rxjs';
import {Species} from '../domain/models/species.model';

export class HttpSpeciesGateway implements GetSpeciesGateway {
    protected readonly _http = inject(HttpClient)

    getSpeciesByUrls(urls: string[]): Observable<Species[]> {
        if (urls.length === 0) {
            return of([])
        }
        return forkJoin(urls.map(url => this._http.get<Species>(url)))
    }
}
