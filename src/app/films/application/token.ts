import {InjectionToken} from '@angular/core';
import {GetFilmGateway} from '../domain/gateways/get-film.gateway';

export const GET_FILM_GATEWAY = new InjectionToken<GetFilmGateway>('GetFilmGateway')
