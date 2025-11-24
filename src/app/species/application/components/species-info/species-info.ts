import {ChangeDetectionStrategy, Component, inject, input} from '@angular/core';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';
import {GET_SPECIES_GATEWAY} from '../../token';
import {GetSpeciesByUrlsUseCase} from '../../../domain/uses-cases/get-species-by-urls.use-case';

@Component({
    selector: "app-species-info",
    templateUrl: "./species-info.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SpeciesInfo {
    readonly _speciesUrls = input.required<string[]>()

    private readonly _gateway = inject(GET_SPECIES_GATEWAY)
    protected readonly species = toSignal(
        toObservable(this._speciesUrls).pipe(
            switchMap(urls => new GetSpeciesByUrlsUseCase(this._gateway).execute(urls))
        ),
        {initialValue: []}
    )
}
