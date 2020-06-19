import { Observable } from 'rxjs';
import { Select2OptionData } from 'ng-select2';
import { ViewsVM, ActionURLVM } from 'src/app/domain/model/view/viewmodel';
export abstract class IViewService {
    abstract getviews():Observable<Object>;
    abstract getActionURL(): Observable<Array<Select2OptionData>> ;
    abstract getAuthViewsddllist(): Observable<Array<Select2OptionData>>;
    abstract createview(view: ViewsVM):Observable<Object>;
    abstract createactionurl(url:ActionURLVM):Observable<Object>;
    abstract deleteView(id: number):Observable<Object>;
}