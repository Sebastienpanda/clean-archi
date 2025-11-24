import {InjectionToken} from '@angular/core';
import {GetPlanetGateway} from '../domain/gateways/get-planet.gateway';

export const GET_PLANET_GATEWAY = new InjectionToken<GetPlanetGateway>('GetPlanetGateway');
