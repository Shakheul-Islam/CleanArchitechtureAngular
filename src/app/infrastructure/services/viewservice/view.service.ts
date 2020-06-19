import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Select2OptionData } from 'ng-select2';
import { IViewService } from 'src/app/application/iservices/iviewservice/iview.service';
import { ViewsVM, ActionURLVM } from 'src/app/domain/model/view/viewmodel';

@Injectable({
  providedIn: 'root'
})
export class ViewService extends IViewService {

  baseUrl = environment.apiUrl + 'authview/';
  constructor(private http: HttpClient) {
      super();
  }

  getviews() {
    return this.http.get(this.baseUrl + 'getall');
  }

  getActionURL(): Observable<Array<Select2OptionData>> {
    return this.http.get<Array<Select2OptionData>>(this.baseUrl + 'getviewsurl');           
    }
    
  getAuthViewsddllist(): Observable<Array<Select2OptionData>> {
    return this.http.get<Array<Select2OptionData>>(this.baseUrl + 'getauthviewsddllist');
  }
  
  createview(view: ViewsVM) {
    console.log(view);
    return this.http.post(this.baseUrl + 'createview', view);
  }

  createactionurl(url:ActionURLVM) {
    debugger;
    console.log(url);
    return this.http.post(this.baseUrl + 'createactionurl', url);
  }

  deleteView(id: number) {
    return this.http.delete(this.baseUrl + id);
  }
}