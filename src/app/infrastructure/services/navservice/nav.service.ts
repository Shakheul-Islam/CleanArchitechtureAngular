import { Injectable } from '@angular/core';
import { Observable} from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';
import { Menu } from 'src/app/domain/model/menu/menu';
import { INavService } from 'src/app/application/iservices/inavservice/inav.service';



@Injectable({
  providedIn: 'root'
})
export class NavService extends INavService{
  baseUrl = environment.apiUrl + 'auth/';
  constructor(private http: HttpClient) {
    super();
  }

  getAllViews(): Observable<Menu[]>{
    return this.http.get(this.baseUrl + 'getallmenus' ).pipe(
           map((data: Menu[]) => {
             return data;
           })
        )
    }

    getAllViews2() {
      return this.http.get(this.baseUrl + 'getallmenus');
    }
}
