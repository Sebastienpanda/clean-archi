import {ChangeDetectionStrategy, Component, inject, input} from '@angular/core';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';
import {GET_STARSHIPS_GATEWAY} from '../../token';
import {GetStarshipsByUrlsUseCase} from '../../../domain/uses-cases/get-starships-by-urls.use-case';

@Component({
    selector: "app-starships-info",
    templateUrl: "./starships-info.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StarshipsInfo {
    readonly _starshipsUrls = input.required<string[]>()

    private readonly _gateway = inject(GET_STARSHIPS_GATEWAY)
    protected readonly starships = toSignal(
        toObservable(this._starshipsUrls).pipe(
            switchMap(urls => new GetStarshipsByUrlsUseCase(this._gateway).execute(urls))
        ),
        {initialValue: []}
    )
}
