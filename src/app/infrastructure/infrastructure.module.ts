import { NgModule } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { IAuthService } from '../application/iservices/iauthservice/iauth.service';
import { INavService } from '../application/iservices/inavservice/inav.service';
import { NavService } from './services/navservice/nav.service';
import { IRoleService } from '../application/iservices/iroleservice/irole.service';
import { RoleService } from './services/roleservice/role.service';
import { IPermissionService } from '../application/iservices/ipermissionservice/ipermission.service';
import { PermissionService } from './services/permission/permission.service';
import { AuthService } from './services/authservice/auth.service';
import { IViewService } from '../application/iservices/iviewservice/iview.service';
import { ViewService } from './services/viewservice/view.service';
import { IUserService } from '../application/iservices/iuserservice/iuser.service';
import { UserService } from './services/userservice/user.service';
import { IAcademicInfoService } from '../application/iservices/iacademicinfoservice/iacademicinfo.service';
import { AcademicInfoService } from './services/academicinfoservice/academicinfo.service';
import { IPersonalInfoService } from '../application/iservices/ipersonalinfoservice/ipersonalinfo.service';
import { PersonalInfoService } from './services/personalinfoservice/personalinfo.service';
import { IProfessionalInfoService } from '../application/iservices/iprofessionalinfoservice/iprofessionalinfo.service';
import { ProfessionalInfoService } from './services/professionalinfoservice/professionalinfo.service';
import { IPreviousRouteService } from '../application/iservices/irouteservice/ipreviousroute.service';
import { PreviousRouteService } from './services/routeservice/previousroute.service';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    {provide: IAuthService, useClass: AuthService},
    {provide: INavService, useClass: NavService},
    {provide: IRoleService, useClass: RoleService},
    {provide: IPermissionService, useClass: PermissionService},
    {provide: IViewService, useClass: ViewService},
    {provide: IUserService, useClass: UserService},
    {provide: IAcademicInfoService, useClass: AcademicInfoService},
    {provide: IPersonalInfoService, useClass: PersonalInfoService},
    {provide: IProfessionalInfoService, useClass: ProfessionalInfoService}
  ]
})
export class InfrastructureModule { }
