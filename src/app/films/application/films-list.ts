import {ChangeDetectionStrategy, Component, inject, input, output} from '@angular/core';
import {GetFilmsByUrlsUseCase} from '../domain/uses-cases/get-all-films.use-case';
import {GET_FILM_GATEWAY} from './token';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';
import {FilmList} from './components/film-list/film-list';

@Component({
    selector: "app-films-list",
    templateUrl: "./films-list.html",
    imports: [FilmList],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilmsList {
    readonly _filmUrls = input.required<string[]>()
    readonly _peopleName = input.required<string>()
    readonly _close = output<void>()

    private readonly _gateway = inject(GET_FILM_GATEWAY)
    protected readonly films = toSignal(
        toObservable(this._filmUrls).pipe(
            switchMap(urls => new GetFilmsByUrlsUseCase(this._gateway).execute(urls))
        ),
        {initialValue: []}
    )

    onClose(): void {
        this._close.emit()
    }
}
