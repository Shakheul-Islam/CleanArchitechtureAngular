import { Observable } from 'rxjs';
import { RoleVM } from 'src/app/domain/model/role/rolevm';
import { PaginatedResult } from '../../common/helpers/pagination/pagination';
export abstract class IRoleService{
 abstract getroles():Observable<Object>;
 abstract getrolebyid():Observable<Object>;
 abstract createrole(role:RoleVM):Observable<Object>;
 abstract deleterole(id:number):Observable<Object>;
 abstract getallroles(page?, itemsPerPage?,roleName?):Observable<PaginatedResult<RoleVM[]>>
}