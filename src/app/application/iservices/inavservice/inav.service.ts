import { Observable } from 'rxjs';
import { Menu } from 'src/app/domain/model/menu/menu';

export abstract class INavService {
    abstract  getAllViews(): Observable<Menu[]>;
    abstract getAllViews2(): Observable<object>;
}
