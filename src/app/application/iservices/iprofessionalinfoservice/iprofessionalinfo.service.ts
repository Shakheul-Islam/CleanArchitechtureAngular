import { Observable } from 'rxjs';

export abstract class IProfessionalInfoService {
    abstract getProfessionalInfo():Observable<Object>;
    abstract createProfessionalInfo( model:any):Observable<Object>;
    abstract deleteProfessionalInfo(id: number):Observable<Object>;
}