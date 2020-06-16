import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Router, ActivatedRoute } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { CustomHttpParamEncoder } from 'src/app/application/common/helpers/httppararm/http-param-encoder-decoder';
import { ConfirmEqualValidatorDirective } from 'src/app/application/common/helpers/equality-check/equality-check-helper';

@Component({
  selector: 'app-changepassword',
  templateUrl: './changepassword.component.html',
  styleUrls: ['./changepassword.component.css']
})
export class ChangepasswordComponent implements OnInit {
  imagePath: string ="assets/images/logo/caab_logo.png";
  id:string ='';
  email:string='';
  public changePasswordForm: FormGroup;
  model: any = {};
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    public authService: IAuthService,
    private alertify: AlertifyService,
    private router: Router,
    private _Activatedroute:ActivatedRoute,
    private spinner: SpinnerService,
    private paramhelper: CustomHttpParamEncoder
  ) { }


  createChangePasswordForm() {
    this.changePasswordForm = this.formBuilder.group({
      userId:this.id,
      email: this.email,
      password:['',Validators.required],
      confirmpassword:['',[Validators.required,Validators.minLength(5)]]
    });
  }

 ngOnInit() {
  if (this.authService.loggedIn()) {
    this.router.navigate(['/dashboard/default/']);
  }
    this._Activatedroute.paramMap.subscribe(params=>{
    let id = this.paramhelper.decodeKey(params.get('userid'));
    let email = this.paramhelper.decodeKey(params.get('email'));
    this.id=id;
    this.email=email;
   });
  this.createChangePasswordForm();
}

get fval() { 
  return this.changePasswordForm.controls; 
}

changepassword() {
  this.submitted = true;
  if (this.changePasswordForm.invalid) {
    return;
  }
  this.spinner.showSpinner();
  this.authService.changepassword(this.changePasswordForm.value).subscribe(
    next => {
      this.alertify.success('Password Changed Successfully');
    },
    error => {
      this.alertify.error('Failed to Changed Password');
      this.spinner.hideSpinner();
    },
    () => {
      this.spinner.hideSpinner();
      this.router.navigate(['/auth/login/']);
    }
  );
}

}
