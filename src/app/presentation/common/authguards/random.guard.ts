import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanLoad,
  Route,
  UrlSegment,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router,
} from '@angular/router';
import { Observable } from 'rxjs';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';


@Injectable({
  providedIn: 'root',
})
export class RandomGuard implements CanActivate {
  constructor(
    private authService: IAuthService,
    private router: Router,
    private alertify: AlertifyService
  ) {}
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    debugger;
    let url: string = state.url;
    console.log(url);
    if (this.authService.loggedIn()) {
      let canAccess = this.CheckPermission(state.url);
      if (canAccess) {
        return true;
      } else {
        this.router.navigate(['/accessdenied']);
        return false;
      }
    } else {
      this.router.navigate(['/unauthorized']);
      return false;
    }
  }
  CheckPermission(url: string): boolean {
    return this.authService.CheckPermission(url);
  }
}
