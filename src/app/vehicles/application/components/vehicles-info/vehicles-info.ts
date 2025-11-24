import {ChangeDetectionStrategy, Component, inject, input} from '@angular/core';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';
import {GET_VEHICLES_GATEWAY} from '../../token';
import {GetVehiclesByUrlsUseCase} from '../../../domain/uses-cases/get-vehicles-by-urls.use-case';

@Component({
    selector: "app-vehicles-info",
    templateUrl: "./vehicles-info.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class VehiclesInfo {
    readonly _vehiclesUrls = input.required<string[]>()

    private readonly _gateway = inject(GET_VEHICLES_GATEWAY)
    protected readonly vehicles = toSignal(
        toObservable(this._vehiclesUrls).pipe(
            switchMap(urls => new GetVehiclesByUrlsUseCase(this._gateway).execute(urls))
        ),
        {initialValue: []}
    )
}
