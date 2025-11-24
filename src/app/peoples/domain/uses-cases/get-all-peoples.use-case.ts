import {GetPeoplesGateway} from '../gateways/get-peoples.gateway';
import {Observable} from 'rxjs';
import {People} from '../models/people';

export class GetAllPeoplesUseCase {
    constructor(private readonly _gateway: GetPeoplesGateway) {
    }

    execute(): Observable<People[]> {
        return this._gateway.getPeoples()
    }
}
