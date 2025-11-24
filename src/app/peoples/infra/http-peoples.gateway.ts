import {GetPeoplesGateway} from '../domain/gateways/get-peoples.gateway';
import {inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {People} from '../domain/models/people';


export class HttpPeoplesGateway implements GetPeoplesGateway {
    protected readonly _http = inject(HttpClient)

    getPeoples(): Observable<People[]> {
        return this._http.get<People[]>("https://swapi.info/api/people").pipe(map(data => {
            return this.structuredDataApi(data)
        }))
    }

    private structuredDataApi(peoples: People[]) {
        return peoples.map((people): People => {
            const id = people.url.split("/").pop() ?? "";
            return {
                ...people,
                id,
            }
        })
    }
}
