import {Observable} from 'rxjs';
import {Vehicle} from '../models/vehicle.model';

export interface GetVehiclesGateway {
    getVehiclesByUrls(urls: string[]): Observable<Vehicle[]>;
}
