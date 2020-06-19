import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Router } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';

@Component({
  selector: 'app-forgetpassword',
  templateUrl: './forgetpassword.component.html',
  styleUrls: ['./forgetpassword.component.css'],
})
export class ForgetpasswordComponent implements OnInit {
  imagePath: string = 'assets/images/logo/caab_logo.png';
  public forgetPasswordForm: FormGroup;
  model: any = {};
  submitted = false;
  constructor(
    private formBuilder: FormBuilder,
    public authService: IAuthService,
    private alertify: AlertifyService,
    private router: Router,
    private spinner: SpinnerService
  ) {}

  createForgetPasswordForm() {
    this.forgetPasswordForm = this.formBuilder.group({
      userName: ['', Validators.required],
    });
  }

  ngOnInit() {
    if (this.authService.loggedIn()) {
      this.router.navigate(['/dashboard/default/']);
    }
    this.createForgetPasswordForm();
  }

  get fval() {
    return this.forgetPasswordForm.controls;
  }

  forgetpassword() {
    debugger;
    this.submitted = true;
    if (this.forgetPasswordForm.invalid) {
      return;
    }
    this.spinner.showSpinner();
    this.authService.forgetpassword(this.forgetPasswordForm.value).subscribe(
      (next) => {
        this.alertify.success(
          'We have sent an email with a password reset link to your email address. Please click on that link and reset the password.'
        );
      },
      (error) => {
        this.alertify.error('Failed to send a request!');
        this.spinner.hideSpinner();
      },
      () => {
        this.spinner.hideSpinner();
        this.router.navigate(['/auth/login/']);
      }
    );
  }
}
