import { Observable } from 'rxjs';
import { UserVM, User } from 'src/app/domain/model/user/user';
import { PaginatedResult } from '../../common/helpers/pagination/pagination';

export abstract class IUserService {
    abstract  getuserbyid(id: number):Observable<Object>;
    abstract  createuser(user: UserVM):Observable<Object>;
    abstract  deleteUser(id: number):Observable<Object>;
    abstract  getUserStatusType():Observable<Object>;
    abstract  getuser(page?, itemsPerPage?,userName?):Observable<PaginatedResult<User[]>>
}