import {InjectionToken} from '@angular/core';
import {GetPeoplesGateway} from '../domain/gateways/get-peoples.gateway';

export const GET_PEOPLES_GATEWAY = new InjectionToken<GetPeoplesGateway>('GetPeoplesGateway')
