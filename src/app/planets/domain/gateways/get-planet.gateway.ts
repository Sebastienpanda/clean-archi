import {Observable} from 'rxjs';
import {Planet} from '../models/planet.model';

export interface GetPlanetGateway {
    getPlanetByUrl(url: string): Observable<Planet>;
}
