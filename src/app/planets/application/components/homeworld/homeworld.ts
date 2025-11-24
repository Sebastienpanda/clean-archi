import {ChangeDetectionStrategy, Component, inject, input} from '@angular/core';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';
import {GET_PLANET_GATEWAY} from '../../token';
import {GetPlanetByUrlUseCase} from '../../../domain/uses-cases/get-planet-by-url.use-case';

@Component({
    selector: "app-homeworld",
    templateUrl: "./homeworld.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Homeworld {
    readonly _homeworldUrl = input.required<string>()

    private readonly _gateway = inject(GET_PLANET_GATEWAY)
    protected readonly planet = toSignal(
        toObservable(this._homeworldUrl).pipe(
            switchMap(url => new GetPlanetByUrlUseCase(this._gateway).execute(url))
        )
    )
}
