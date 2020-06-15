import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegistrationComponent } from './registration/registration.component';
import { ForgetpasswordComponent } from './forgetpassword/forgetpassword.component';
import { VerifyemailComponent } from './verifyemail/verifyemail.component';
import { ChangepasswordComponent } from './changepassword/changepassword.component';



const routes: Routes = [
  {
    path:'login',
    component:LoginComponent
  },
  {
    path:'register',
    component:RegistrationComponent
  },
  {
    path:'forgetpassword',
    component:ForgetpasswordComponent
  },

  {
    path:'verifyemail/:userid/:email',
    component:VerifyemailComponent
  },

  {
    path:'changepassword/:userid/:email',
    component:ChangepasswordComponent
  },


];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
