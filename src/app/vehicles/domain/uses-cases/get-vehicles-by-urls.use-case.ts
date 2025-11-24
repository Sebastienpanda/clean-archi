import {Observable} from 'rxjs';
import {Vehicle} from '../models/vehicle.model';
import {GetVehiclesGateway} from '../gateways/get-vehicles.gateway';

export class GetVehiclesByUrlsUseCase {
    constructor(private readonly gateway: GetVehiclesGateway) {}

    execute(urls: string[]): Observable<Vehicle[]> {
        return this.gateway.getVehiclesByUrls(urls);
    }
}
