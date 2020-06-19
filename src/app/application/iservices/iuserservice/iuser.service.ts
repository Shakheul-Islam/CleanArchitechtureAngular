import { Observable } from 'rxjs';
import { UserVM } from 'src/app/domain/model/user/user';

export abstract class IUserService {
    abstract  getuser():Observable<Object>;
    abstract  getuserbyid(id: number):Observable<Object>;
    abstract  createuser(user: UserVM):Observable<Object>;
    abstract  deleteUser(id: number):Observable<Object>;
    abstract  getUserStatusType():Observable<Object>;
}