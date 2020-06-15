import { Injectable } from '@angular/core';
import { Resolve, Router, ActivatedRouteSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { RoleVM } from 'src/app/domain/model/role/rolevm';
import { IRoleService } from 'src/app/application/iservices/iroleservice/irole.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';


@Injectable()
export class RoleListResolver implements Resolve<RoleVM[]> {
  pageNumber:number;
  pageSize: number;
  roleName="";


  constructor(
    private roleService: IRoleService,
    private router: Router,
    private alertify: AlertifyService
  ) {}

  resolve(route: ActivatedRouteSnapshot): Observable<RoleVM[]> {
    return this.roleService.getallroles(this.pageNumber, this.pageSize, this.roleName).pipe(
      catchError(error => {
        this.alertify.error('Problem retrieving data');
        this.router.navigate(['/']);
        return of(null);
      })
    );
  }
}