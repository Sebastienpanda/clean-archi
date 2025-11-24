import {ChangeDetectionStrategy, Component, inject, input, output} from '@angular/core';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';
import {People} from '../../../domain/models/people';
import {Modal} from '../../../../shared/ui/modal/modal';
import {FilmList} from '../../../../films/application/components/film-list/film-list';
import {Homeworld} from '../../../../planets/application/components/homeworld/homeworld';
import {SpeciesInfo} from '../../../../species/application/components/species-info/species-info';
import {VehiclesInfo} from '../../../../vehicles/application/components/vehicles-info/vehicles-info';
import {StarshipsInfo} from '../../../../starships/application/components/starships-info/starships-info';
import {GET_FILM_GATEWAY} from '../../../../films/application/token';
import {GetFilmsByUrlsUseCase} from '../../../../films/domain/uses-cases/get-all-films.use-case';

@Component({
    selector: "app-people-detail",
    imports: [Modal, FilmList, Homeworld, SpeciesInfo, VehiclesInfo, StarshipsInfo],
    templateUrl: "./people-detail.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PeopleDetail {
    readonly _people = input.required<People>()
    readonly _close = output<void>()

    private readonly _gateway = inject(GET_FILM_GATEWAY)
    protected readonly films = toSignal(
        toObservable(this._people).pipe(
            switchMap(people => new GetFilmsByUrlsUseCase(this._gateway).execute(people.films))
        ),
        {initialValue: []}
    )

    onClose(): void {
        this._close.emit()
    }
}
