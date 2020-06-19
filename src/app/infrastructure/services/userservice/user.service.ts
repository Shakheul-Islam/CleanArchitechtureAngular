import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { UserVM, User } from 'src/app/domain/model/user/user';
import { IUserService } from 'src/app/application/iservices/iuserservice/iuser.service';
import { Observable } from 'rxjs';
import { PaginatedResult } from 'src/app/application/common/helpers/pagination/pagination';
import { map } from 'rxjs/operators';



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

  // getuser() {
  //   return this.http.get(this.baseUrl + 'getall');
  // }
  getuserbyid(id: number) {
    return this.http.get(this.baseUrl + 'getbyid/' + id);
  }
  getUserStatusType() {
    return this.http.get(this.baseUrl + 'getuserstatus');
  }

  getuser(page?, itemsPerPage?,userName?):Observable<PaginatedResult<User[]>> {
    debugger;
        const paginatedResult : PaginatedResult<User[]> = new PaginatedResult<User[]>();
        let params = new HttpParams();
        if(page != null && itemsPerPage != null)
        {
         params = params.append('pageNumber', page);
         params = params.append('pageSize',itemsPerPage);
        }
        if(userName != null || userName != ''){
          params = params.append('userName', userName);
        }
        return this.http.get<User[]>(this.baseUrl + 'getall',{observe:'response', params})
        .pipe(
          map(response=>{
            paginatedResult.result = response.body;
            if(response.headers.get('Pagination') != null){
              paginatedResult.pagination =JSON.parse(response.headers.get('Pagination'))
            }
            return paginatedResult;
          })
     
        );
      }
}
