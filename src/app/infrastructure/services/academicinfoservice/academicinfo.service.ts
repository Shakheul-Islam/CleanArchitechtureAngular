import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserVM } from 'src/app/domain/model/user/user';
import { IAcademicInfoService } from 'src/app/application/iservices/iacademicinfoservice/iacademicinfo.service';



@Injectable({
  providedIn: 'root'
})
export class AcademicInfoService extends IAcademicInfoService{
  baseUrl = environment.apiUrl + 'AcademicInformation/';

constructor(private http: HttpClient) { 
    super();
}

  createAcademicInfo( model:any) {
    debugger;
    return this.http.post(this.baseUrl + 'create', model);
  }
  deleteAcademicInfo(id: number) {
    return this.http.delete(this.baseUrl + id);
  }

  getAcademicInfo() {
    return this.http.get(this.baseUrl + 'getall');
  }

}
