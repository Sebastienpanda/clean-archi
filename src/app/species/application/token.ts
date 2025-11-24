import {InjectionToken} from '@angular/core';
import {GetSpeciesGateway} from '../domain/gateways/get-species.gateway';

export const GET_SPECIES_GATEWAY = new InjectionToken<GetSpeciesGateway>('GetSpeciesGateway');
