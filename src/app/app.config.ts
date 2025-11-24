import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {GET_PEOPLES_GATEWAY} from './peoples/application/token';
import {provideHttpClient, withFetch} from '@angular/common/http';
import {HttpPeoplesGateway} from './peoples/infra/http-peoples.gateway';
import {GET_FILM_GATEWAY} from './films/application/token';
import {HttpFilmGateway} from './films/infra/http-film.gateway';
import {GET_PLANET_GATEWAY} from './planets/application/token';
import {HttpPlanetGateway} from './planets/infra/http-planet.gateway';
import {GET_SPECIES_GATEWAY} from './species/application/token';
import {HttpSpeciesGateway} from './species/infra/http-species.gateway';
import {GET_VEHICLES_GATEWAY} from './vehicles/application/token';
import {HttpVehiclesGateway} from './vehicles/infra/http-vehicles.gateway';
import {GET_STARSHIPS_GATEWAY} from './starships/application/token';
import {HttpStarshipsGateway} from './starships/infra/http-starships.gateway';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideHttpClient(withFetch()),
        {
            provide: GET_PEOPLES_GATEWAY, useClass: HttpPeoplesGateway,
        },
        {
            provide: GET_FILM_GATEWAY, useClass: HttpFilmGateway
        },
        {
            provide: GET_PLANET_GATEWAY, useClass: HttpPlanetGateway
        },
        {
            provide: GET_SPECIES_GATEWAY, useClass: HttpSpeciesGateway
        },
        {
            provide: GET_VEHICLES_GATEWAY, useClass: HttpVehiclesGateway
        },
        {
            provide: GET_STARSHIPS_GATEWAY, useClass: HttpStarshipsGateway
        }
    ]
};
