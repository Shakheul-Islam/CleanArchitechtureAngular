import { Observable } from 'rxjs';
export abstract class IAuthService {
    abstract login(model: any): Observable<void>;
    abstract register(model: any):Observable<Object>;
    abstract forgetpassword(model: any): Observable<Object>;
    abstract verifyemail(model: any): Observable<Object>;
    abstract changepassword(model: any) :Observable<Object>
    abstract loggedIn():boolean;
    abstract isRoleMatch(roleName : string):boolean;
    abstract getAccessToken():string;
    abstract getAccessMenuList() :any;
    abstract removeTokens(): void;
    abstract CheckPermission(url: string): boolean;
    abstract getRoles(): string[];
    abstract roleMatch(allowedRoles): boolean;
    abstract setDecodeToken():void;
    abstract getProfileImage():Observable<Object>;

}