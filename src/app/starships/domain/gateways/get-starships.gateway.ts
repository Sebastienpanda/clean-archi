import {Observable} from 'rxjs';
import {Starship} from '../models/starship.model';

export interface GetStarshipsGateway {
    getStarshipsByUrls(urls: string[]): Observable<Starship[]>;
}
