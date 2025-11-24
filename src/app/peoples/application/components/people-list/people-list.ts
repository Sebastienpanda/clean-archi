import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {People} from '../../../domain/models/people';

@Component({
    selector: "app-people-list",
    templateUrl: "./people.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PeopleList {
    readonly _peopleList = input.required<People>()
    readonly _peopleSelected = output<People>()

    onSelect(): void {
        this._peopleSelected.emit(this._peopleList())
    }
}
