import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './login/login.component';
import { RegistrationComponent } from './registration/registration.component';
import { ForgetpasswordComponent } from './forgetpassword/forgetpassword.component';
import { VerifyemailComponent } from './verifyemail/verifyemail.component';
import { ChangepasswordComponent } from './changepassword/changepassword.component';
import { PresentationModule } from '../../presentation.module';

@NgModule({
  declarations: [LoginComponent, RegistrationComponent, ForgetpasswordComponent, VerifyemailComponent, ChangepasswordComponent],
  imports: [
    CommonModule,
    AuthRoutingModule,
    PresentationModule
  ]
})
export class AuthModule { }
