import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {People} from '../domain/models/people';
import {PeopleList} from './components/people-list/people-list';

@Component({
    selector: "app-peoples-list",
    imports: [PeopleList],
    templateUrl: "./peoples-list.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PeoplesList {
    readonly _peoplesList = input.required<People[]>()
    readonly _peopleSelected = output<People>()

    onPeopleSelected(people: People): void {
        this._peopleSelected.emit(people)
    }
}
