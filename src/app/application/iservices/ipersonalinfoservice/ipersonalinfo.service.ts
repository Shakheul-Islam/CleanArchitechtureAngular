import { Observable } from 'rxjs';

export abstract class IPersonalInfoService {
    abstract getPersonalInfo():Observable<Object>;
    abstract createPersonalInfo( model:any):Observable<Object>;
    abstract  deletePersonalInfo(id: number):Observable<Object>;
}