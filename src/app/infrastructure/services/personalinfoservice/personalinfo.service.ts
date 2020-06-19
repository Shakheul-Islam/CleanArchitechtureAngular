import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserVM } from 'src/app/domain/model/user/user';
import { IPersonalInfoService } from 'src/app/application/iservices/ipersonalinfoservice/ipersonalinfo.service';



@Injectable({
  providedIn: 'root'
})
export class PersonalInfoService extends IPersonalInfoService {
  baseUrl = environment.apiUrl + 'PersonalInformation/';

constructor(private http: HttpClient) {
    super();
}
  getPersonalInfo() {
    return this.http.get(this.baseUrl+ 'getprofile');
  }
  createPersonalInfo( model:any) {
    debugger;
    return this.http.post(this.baseUrl + 'creatpersonalinfo', model);
  }
  deletePersonalInfo(id:number){
    return this.http.delete(this.baseUrl + id);
  }


}
