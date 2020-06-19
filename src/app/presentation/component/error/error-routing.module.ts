import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UnauthorizedComponent } from './unauthorized/unauthorized.component';
import { AccessdeniedComponent } from './accessdenied/accessdenied.component';
import { InternalservererrorComponent } from './internalservererror/internalservererror.component';

const routes: Routes = [
  {
    path:'unauthorized',
    component:UnauthorizedComponent,
    data: {
      title: 'Unauthorized',
      breadcrumb: 'Unauthorized'
    },
  },
  {
    path:'accessdenied',
    component:AccessdeniedComponent,
    data: {
      title: 'Access Denied',
      breadcrumb: 'Access Denied'
    },

  },
  {
    path:'internalservererror',
    component:InternalservererrorComponent,
    data: {
      title: 'Server Error',
      breadcrumb: 'Internal Server Error'
    },
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ErrorRoutingModule { }
