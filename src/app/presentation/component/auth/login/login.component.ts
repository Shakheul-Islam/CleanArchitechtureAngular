import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Router } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  public loginForm: FormGroup;
  submitted = false;
  model: any = {};
  checked:boolean =true;
  imagePath: string ="assets/images/logo/caab_logo.png";
  constructor(
    private formBuilder: FormBuilder,
    public authService: IAuthService,
    private alertify: AlertifyService,
    private router: Router,
    private spinner: SpinnerService
  ) { }

  ngOnInit() {
    if (this.authService.loggedIn()) {
      this.router.navigate(['/dashboard/default/']);
    }
    this.createLoginForm();
  }

  
  createLoginForm() {
    this.loginForm = this.formBuilder.group({
      userName: ['',Validators.required],
      password: ['',[Validators.required,Validators.minLength(5)]]
    });
  }

  get fval() { 
    return this.loginForm.controls; 
  }

  login() {
    debugger;
    this.submitted = true;
    if (this.loginForm.invalid) {
      return;
    }
    this.spinner.showSpinner();
    this.authService.login(this.loginForm.value).subscribe(
      next => {
        this.alertify.success('Login successfully!');
      },
      error => {
        console.log(error);
        this.alertify.error('Failed to login!');
        this.spinner.hideSpinner();
      },
      () => {
        this.spinner.hideSpinner();
        this.router.navigate(['/dashboard/default/']);
      }
    );
  }
  onCheckboxChange(e) {
    debugger;
    this.checked =!this.checked;
  }

}
