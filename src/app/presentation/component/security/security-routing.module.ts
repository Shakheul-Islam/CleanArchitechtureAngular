import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ViewlistComponent } from './view/viewlist/viewlist.component';
import { UserlistComponent } from './user/userlist/userlist.component';
import { RolelistComponent } from './role/rolelist/rolelist.component';
import { AccessPermissionComponent } from './access-permission/access-permission.component';
import { RoleListResolver } from '../../common/roleresolver/role-list.resolver';
import { AuthGuard } from '../../common/authguards/auth.guard';
import { UserResolver } from '../../resolvers/users.resolver';


const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'view',
        component: ViewlistComponent,
        canActivate:[AuthGuard],   
        data: {
          title: 'Views',
          breadcrumb: 'View'
        }
      },
      {
        path: 'user',
        component: UserlistComponent,
        canActivate:[AuthGuard], 
        resolve:{users:UserResolver},  
        data: {
          title: 'User',
          breadcrumb: 'User'
        }
      },
      {
        path: 'role',
        component: RolelistComponent,
        canActivate:[AuthGuard],   
        resolve:{roles:RoleListResolver},
        data: {
          title: 'Role',
          breadcrumb: 'Role'
        }
      },
      {
        path: 'permission',
        component: AccessPermissionComponent,   
        canActivate:[AuthGuard],   
        data: {
          title: 'Access Permission List',
          breadcrumb: 'Access Permission'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SecurityRoutingModule { }


 // {
      //   path: 'userprofile',
      //   component: UserprofileComponent,
      //   canActivate:[AuthGuard],   
      //   data: {
      //     title: 'User Profile',
      //     breadcrumb: 'User Profile'
      //   }
      // },
      // {
      //   path: 'academicinfo',
      //   component: UsereducationalinfoComponent,
      //   canActivate:[AuthGuard],   
      //   data: {
      //     title: 'User Academic Information',
      //     breadcrumb: 'User Academic Information'
      //   }
      // },
      // {
      //   path: 'personalinfo',
      //   component: PersonalinfoComponent,
      //   canActivate:[AuthGuard],   
      //   data: {
      //     title: 'User Personal Information',
      //     breadcrumb: 'User Personal Information'
      //   }
      // },
      // {
      //   path: 'professionalinfo',
      //   canActivate:[AuthGuard],   
      //   component: UserprofessionalinfoComponent,
      //   data: {
      //     title: 'User Professional Information',
      //     breadcrumb: 'User Professional Information'
      //   }
      // },