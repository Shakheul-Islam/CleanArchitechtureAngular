import { Injectable } from '@angular/core';
import { Resolve, Router, ActivatedRouteSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { User } from 'src/app/domain/model/user/user';
import { IUserService } from 'src/app/application/iservices/iuserservice/iuser.service';


@Injectable()
export class UserResolver implements Resolve<User[]> {
  pageNumber:number;
  pageSize: number;
  userName="";


  constructor(
    private userService: IUserService,
    private router: Router,
    private alertify: AlertifyService
  ) {}

  resolve(route: ActivatedRouteSnapshot): Observable<User[]> {
    return this.userService.getuser(this.pageNumber, this.pageSize, this.userName).pipe(
      catchError(error => {
        this.alertify.error('Problem retrieving data');
        this.router.navigate(['/']);
        return of(null);
      })
    );
  }
}