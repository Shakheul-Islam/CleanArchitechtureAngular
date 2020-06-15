import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { response } from 'express';
import { Observable } from 'rxjs';
import { RoleVM } from 'src/app/domain/model/role/rolevm';
import { PaginatedResult } from 'src/app/application/common/helpers/pagination/pagination';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  baseUrl = environment.apiUrl + 'authrole/';
  constructor(private http: HttpClient) { }

  getroles() {
    return this.http.get(this.baseUrl + 'getall');
  }
  getrolebyid(id: number) {
    return this.http.get(this.baseUrl+'getbyid/' + id);
  }
  createrole(role: RoleVM) {
    console.log(role);
    return this.http.post(this.baseUrl + 'createrole', role);
  }

  deleterole(id: number) {
    return this.http.delete(this.baseUrl + id);
  }

  getallroles(page?, itemsPerPage?,roleName?):Observable<PaginatedResult<RoleVM[]>> {
debugger;
    const paginatedResult : PaginatedResult<RoleVM[]> = new PaginatedResult<RoleVM[]>();
    let params = new HttpParams();
    if(page != null && itemsPerPage != null)
    {
     params = params.append('pageNumber', page);
     params = params.append('pageSize',itemsPerPage);
    }
    if(roleName != null || roleName != ''){
      params = params.append('roleName', roleName);
    }
    return this.http.get<RoleVM[]>(this.baseUrl + 'getallroles',{observe:'response', params})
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
