import {Observable} from 'rxjs';
import {People} from '../models/people';

export interface GetPeoplesGateway {
    getPeoples(): Observable<People[]>
}
