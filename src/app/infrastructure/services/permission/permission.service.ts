import { Injectable, EventEmitter } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IPermissionService } from 'src/app/application/iservices/ipermissionservice/ipermission.service';

@Injectable({
  providedIn: 'root'
})
  export class PermissionService extends IPermissionService{
  baseUrl = environment.apiUrl + 'aclpermission/';
  constructor(private http: HttpClient) {
      super();
  }

  getAccessViews(Id: string) {
    let params = new HttpParams();
    if(Id != null || Id != undefined || Id !=""){
      params = params.append('id', Id);
    }
    return this.http.get(this.baseUrl + 'getallaccessviews',{observe:'response', params});
  }
    savePermission(model){
       return this.http.post(this.baseUrl +'savepermission',model);
    }

    notifyEvent(result : boolean){
      debugger;
      this.permissionChanged.emit(result);
    }

    // getallviews(id:number):Observable<AccessPermissionVM[]> {
    //   debugger;
    //       let accessPermissionVM : AccessPermissionVM[] = [];
    //       let params = new HttpParams();
          
    //       if(id > 0){
    //         params = params.append('id', id.toString());
    //       }
    //       return this.http.get<AccessPermissionVM[]>(this.baseUrl + 'getallaccessviews',{observe:'response', params})
    //       .pipe(
    //         map(response=>{
    //           console.log(response);
    //           accessPermissionVM = response.body;
    //           return accessPermissionVM;
    //         })
       
    //       );
    //     }
}
