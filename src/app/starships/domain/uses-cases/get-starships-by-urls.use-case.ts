import {Observable} from 'rxjs';
import {Starship} from '../models/starship.model';
import {GetStarshipsGateway} from '../gateways/get-starships.gateway';

export class GetStarshipsByUrlsUseCase {
    constructor(private readonly gateway: GetStarshipsGateway) {}

    execute(urls: string[]): Observable<Starship[]> {
        return this.gateway.getStarshipsByUrls(urls);
    }
}
