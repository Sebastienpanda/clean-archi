import {Injectable} from '@angular/core';
import {GetPeoplesGateway} from '../domain/gateways/get-peoples.gateway';
import {BehaviorSubject, defer, Observable} from 'rxjs';
import {People} from '../domain/models/people';

@Injectable({
    providedIn: 'root'
})
export class InMemoryPeoplesGateway implements GetPeoplesGateway {
    private readonly _peoples = new BehaviorSubject<People[]>([{
        id: "1",
        name: "Luke Skywalker",
        height: 172,
        mass: 77,
        birth_year: "19BBY",
        hair_color: "blond",
        skin_color: "fair",
        eye_color: "blue",
        gender: "male",
        url: "http://localhost:8080/1",
        films: ["http://localhost:8080/1", "http://localhost:8080/1", "http://localhost:8080/1"],
        homeworld: "http://localhost:8080/planets/1",
        species: [],
        vehicles: [],
        starships: []
    },
        {
            id: "2",
            name: "Darth Vader",
            height: 202,
            mass: 136,
            birth_year: "41.9BBY",
            hair_color: "",
            skin_color: "white",
            eye_color: "yellow",
            gender: "male",
            url: "http://localhost:8080/1",
            films: ["http://localhost:8080/1", "http://localhost:8080/1", "http://localhost:8080/1"],
            homeworld: "http://localhost:8080/planets/1",
            species: [],
            vehicles: [],
            starships: []
        },
        {
            id: "3",
            name: "Leia Organa",
            height: 150,
            mass: 49,
            birth_year: "19BBY",
            hair_color: "brown",
            skin_color: "light",
            eye_color: "brown",
            gender: "female",
            url: "http://localhost:8080/1",
            films: ["http://localhost:8080/1", "http://localhost:8080/1", "http://localhost:8080/1"],
            homeworld: "http://localhost:8080/planets/2",
            species: [],
            vehicles: [],
            starships: []
        }])

    getPeoples(): Observable<People[]> {
        return defer(() => this._peoples.asObservable())
    }
}
