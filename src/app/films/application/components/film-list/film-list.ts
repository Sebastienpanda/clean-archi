import {Component, input} from '@angular/core';
import {Film} from '../../../domain/models/film.model';

@Component({
    selector: "app-film-list",
    templateUrl: "./film-list.html"
})

export class FilmList {
    readonly _film = input.required<Film>()
}
