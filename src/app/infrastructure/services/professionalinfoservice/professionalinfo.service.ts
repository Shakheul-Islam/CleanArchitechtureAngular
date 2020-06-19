import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient} from '@angular/common/http';
import { IProfessionalInfoService } from 'src/app/application/iservices/iprofessionalinfoservice/iprofessionalinfo.service';

@Injectable({
  providedIn: 'root'
})
export class ProfessionalInfoService extends IProfessionalInfoService {
  baseUrl = environment.apiUrl + 'ProfessionalInformation/';

constructor(private http: HttpClient) {
    super();
}
  getProfessionalInfo() {
    return this.http.get(this.baseUrl + 'getall');
  }
  createProfessionalInfo( model:any) {
    debugger;
    return this.http.post(this.baseUrl + 'create', model);
  }

  deleteProfessionalInfo(id: number) {
    return this.http.delete(this.baseUrl + id);
  }

}
