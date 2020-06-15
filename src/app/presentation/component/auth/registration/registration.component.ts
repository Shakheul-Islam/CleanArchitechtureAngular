import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Router } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {
  public registerForm: FormGroup;
  submitted = false;
  model: any = {};
  imagePath: string ="assets/images/logo/caab_logo.png";
  checked:boolean =true;
  constructor(
    private formBuilder: FormBuilder,
    public authService: IAuthService,
    private alertify: AlertifyService,
    private router: Router,
    private spinner: SpinnerService) { }

  ngOnInit(): void {
    if (this.authService.loggedIn()) {
      this.router.navigate(['/dashboard/default/']);
    }
    this.createRegisterForm();
  }
  createRegisterForm() {
    this.registerForm = this.formBuilder.group({
      firstName:['',Validators.required],
      lastName:['',Validators.required],
      userName: ['',Validators.required],
      email:['',[Validators.required,Validators.email]],
      password: ['', [Validators.required,Validators.minLength(5)]],
      confirmPassword: ['',Validators.required],
      phoneNumber:['',Validators.required]
    })
  }


  get fval() { 
    return this.registerForm.controls; 
  }

  register() {
    this.submitted = true;
    if (this.registerForm.invalid) {
       return;
    }
    this.spinner.showSpinner();
    this.authService.register(this.registerForm.value).subscribe(
      next => {
        this.alertify.success('Successfully registered. We have sent an email verification link to your email address. Please click on that link and verify your email.');
      },
      error => {
        this.alertify.error('Failed to Registered!');
        this.spinner.hideSpinner();
      },
      () => {
        this.spinner.hideSpinner();
        this.router.navigate(['/auth/login/']);
      }
    );
  }

  onCheckboxChange(e) {
    debugger;
    this.checked =!this.checked;
  }

}
