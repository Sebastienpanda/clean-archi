import {GetFilmGateway} from '../gateways/get-film.gateway';
import {Observable} from 'rxjs';
import {Film} from '../models/film.model';

export class GetFilmsByUrlsUseCase {
    constructor(private readonly _gateway: GetFilmGateway) {
    }

    execute(urls: string[]): Observable<Film[]> {
        return this._gateway.getFilmsByUrls(urls)
    }
}
