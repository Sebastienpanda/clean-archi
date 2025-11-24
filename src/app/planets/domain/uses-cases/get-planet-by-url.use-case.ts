import {Observable} from 'rxjs';
import {Planet} from '../models/planet.model';
import {GetPlanetGateway} from '../gateways/get-planet.gateway';

export class GetPlanetByUrlUseCase {
    constructor(private readonly gateway: GetPlanetGateway) {}

    execute(url: string): Observable<Planet> {
        return this.gateway.getPlanetByUrl(url);
    }
}
