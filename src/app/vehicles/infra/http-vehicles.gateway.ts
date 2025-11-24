import {GetVehiclesGateway} from '../domain/gateways/get-vehicles.gateway';
import {inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {forkJoin, Observable, of} from 'rxjs';
import {Vehicle} from '../domain/models/vehicle.model';

export class HttpVehiclesGateway implements GetVehiclesGateway {
    protected readonly _http = inject(HttpClient)

    getVehiclesByUrls(urls: string[]): Observable<Vehicle[]> {
        if (urls.length === 0) {
            return of([])
        }
        return forkJoin(urls.map(url => this._http.get<Vehicle>(url)))
    }
}
