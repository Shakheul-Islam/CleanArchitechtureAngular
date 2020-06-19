import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SecurityRoutingModule } from './security-routing.module';
import { AccessPermissionComponent } from './access-permission/access-permission.component';
import { RolelistComponent } from './role/rolelist/rolelist.component';
import { RolecreateComponent } from './role/rolecreate/rolecreate.component';
import { UserlistComponent } from './user/userlist/userlist.component';
import { UsercreateComponent } from './user/usercreate/usercreate.component';
import { ViewcreateComponent } from './view/viewcreate/viewcreate.component';
import { ViewlistComponent } from './view/viewlist/viewlist.component';
import { RoleListResolver } from '../../common/roleresolver/role-list.resolver';
import { ModalModule } from 'ngx-bootstrap/modal';
import { PresentationModule } from '../../presentation.module';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { NgxPaginationModule} from 'ngx-pagination';
import { NgSelect2Module } from 'ng-select2';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { UserResolver } from '../../resolvers/users.resolver';

@NgModule({
  declarations: [AccessPermissionComponent, RolelistComponent, RolecreateComponent, UserlistComponent, UsercreateComponent, ViewcreateComponent, ViewlistComponent],
  imports: [
    CommonModule,
    NgSelect2Module,
    PresentationModule,
    SecurityRoutingModule,
    ModalModule.forRoot(),
    PaginationModule.forRoot(),
    BsDatepickerModule.forRoot(),
    NgxPaginationModule,
  ],
  entryComponents: [
    ViewcreateComponent,
    UsercreateComponent,
    RolecreateComponent
   
  ],
  providers: [
    RoleListResolver,
    UserResolver
  ],
})
export class SecurityModule { }
