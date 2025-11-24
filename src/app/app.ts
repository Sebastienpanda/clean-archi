import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {AsyncPipe} from '@angular/common';
import {PeoplesList} from './peoples/application/peoples-list';
import {GetAllPeoplesUseCase} from './peoples/domain/uses-cases/get-all-peoples.use-case';
import {GET_PEOPLES_GATEWAY} from './peoples/application/token';
import {PeopleDetail} from './peoples/application/components/people-detail/people-detail';
import {People} from './peoples/domain/models/people';

@Component({
    selector: 'app-root',
    imports: [AsyncPipe, PeoplesList, PeopleDetail],
    templateUrl: './app.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
    protected readonly getPeople$ = new GetAllPeoplesUseCase(inject(GET_PEOPLES_GATEWAY)).execute()
    protected readonly selectedPeople = signal<People | null>(null)

    onPeopleSelected(people: People): void {
        this.selectedPeople.set(people)
    }

    onCloseModal(): void {
        this.selectedPeople.set(null)
    }
}
