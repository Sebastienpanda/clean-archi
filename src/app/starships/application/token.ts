import {InjectionToken} from '@angular/core';
import {GetStarshipsGateway} from '../domain/gateways/get-starships.gateway';

export const GET_STARSHIPS_GATEWAY = new InjectionToken<GetStarshipsGateway>('GetStarshipsGateway');
