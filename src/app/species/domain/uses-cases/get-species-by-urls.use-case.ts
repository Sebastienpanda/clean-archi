import {Observable} from 'rxjs';
import {Species} from '../models/species.model';
import {GetSpeciesGateway} from '../gateways/get-species.gateway';

export class GetSpeciesByUrlsUseCase {
    constructor(private readonly gateway: GetSpeciesGateway) {}

    execute(urls: string[]): Observable<Species[]> {
        return this.gateway.getSpeciesByUrls(urls);
    }
}
