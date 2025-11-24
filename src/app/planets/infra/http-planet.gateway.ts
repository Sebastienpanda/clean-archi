import {GetPlanetGateway} from '../domain/gateways/get-planet.gateway';
import {inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Planet} from '../domain/models/planet.model';

export class HttpPlanetGateway implements GetPlanetGateway {
    protected readonly _http = inject(HttpClient)

    getPlanetByUrl(url: string): Observable<Planet> {
        return this._http.get<Planet>(url)
    }
}
