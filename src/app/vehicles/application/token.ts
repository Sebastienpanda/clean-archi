import {InjectionToken} from '@angular/core';
import {GetVehiclesGateway} from '../domain/gateways/get-vehicles.gateway';

export const GET_VEHICLES_GATEWAY = new InjectionToken<GetVehiclesGateway>('GetVehiclesGateway');
