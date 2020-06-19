import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserVM } from 'src/app/domain/model/user/user';
import { IUserService } from 'src/app/application/iservices/iuserservice/iuser.service';



@Injectable({
  providedIn: 'root'
})
export class UserService extends IUserService {
  baseUrl = environment.apiUrl + 'user/';

constructor(private http: HttpClient) {
    super();
}

  createuser(user: UserVM) {
    console.log(user);
    return this.http.post(this.baseUrl + 'createuser', user);
  }

  deleteUser(id: number) {
    return this.http.delete(this.baseUrl + id);
  }

  getuser() {
    return this.http.get(this.baseUrl + 'getall');
  }
  getuserbyid(id: number) {
    return this.http.get(this.baseUrl + 'getbyid/' + id);
  }
  getUserStatusType() {
    return this.http.get(this.baseUrl + 'getuserstatus');
  }
}
