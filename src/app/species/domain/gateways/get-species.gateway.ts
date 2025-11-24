import {Observable} from 'rxjs';
import {Species} from '../models/species.model';

export interface GetSpeciesGateway {
    getSpeciesByUrls(urls: string[]): Observable<Species[]>;
}
