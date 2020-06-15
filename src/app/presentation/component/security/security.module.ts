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


@NgModule({
  declarations: [AccessPermissionComponent, RolelistComponent, RolecreateComponent, UserlistComponent, UsercreateComponent, ViewcreateComponent, ViewlistComponent],
  imports: [
    CommonModule,
    SecurityRoutingModule
  ]
})
export class SecurityModule { }
