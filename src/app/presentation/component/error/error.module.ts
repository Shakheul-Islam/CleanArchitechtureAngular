import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ErrorRoutingModule } from './error-routing.module';
import { AccessdeniedComponent } from './accessdenied/accessdenied.component';
import { InternalservererrorComponent } from './internalservererror/internalservererror.component';
import { UnauthorizedComponent } from './unauthorized/unauthorized.component';


@NgModule({
  declarations: [AccessdeniedComponent, InternalservererrorComponent, UnauthorizedComponent],
  imports: [
    CommonModule,
    ErrorRoutingModule
  ]
})
export class ErrorModule { }
