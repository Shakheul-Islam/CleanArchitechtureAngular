import { Observable } from 'rxjs';

export abstract class IAcademicInfoService{
    abstract getAcademicInfo():Observable<Object>;
    abstract createAcademicInfo( model:any):Observable<Object>;
    abstract  deleteAcademicInfo(id: number):Observable<Object>;

}