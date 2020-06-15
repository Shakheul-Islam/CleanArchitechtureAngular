import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UnauthorizedComponent } from './unauthorized/unauthorized.component';
import { AccessdeniedComponent } from './accessdenied/accessdenied.component';
import { InternalservererrorComponent } from './internalservererror/internalservererror.component';

const routes: Routes = [
  {
    path:'unauthorized',
    component:UnauthorizedComponent
  },
  {
    path:'accessdenied',
    component:AccessdeniedComponent

  },
  {
    path:'internalservererror',
    component:InternalservererrorComponent
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ErrorRoutingModule { }
