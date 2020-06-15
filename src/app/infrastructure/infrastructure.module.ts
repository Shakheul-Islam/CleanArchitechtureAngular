import { NgModule } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { IAuthService } from '../application/iservices/iauthservice/iauth.service';
import { AuthService } from './services/authservice/auth.service';
import { INavService } from '../application/iservices/inavservice/inav.service';
import { NavService } from './services/navservice/nav.service';
import { WINDOW } from '../presentation/common/windowshelper/windows.service';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    {provide: IAuthService, useClass: AuthService},
    {provide: INavService, useClass: NavService},
  ]
})
export class InfrastructureModule { }
