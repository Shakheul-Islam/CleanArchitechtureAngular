import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { CustomHttpParamEncoder } from 'src/app/application/common/helpers/httppararm/http-param-encoder-decoder';

@Component({
  selector: 'app-verifyemail',
  templateUrl: './verifyemail.component.html',
  styleUrls: ['./verifyemail.component.css'],
})
export class VerifyemailComponent implements OnInit {
  id: string = '';
  email: string = '';
  public emailverify: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    public authService: IAuthService,
    private _Activatedroute: ActivatedRoute,
    private alertify: AlertifyService,
    private router: Router,
    private spinner: SpinnerService,
    private paramhelper: CustomHttpParamEncoder
  ) {}

  createemailverifyForm() {
    this.emailverify = this.formBuilder.group({
      id: this.id,
      email: this.email,
    });
  }

  ngOnInit() {
    this._Activatedroute.paramMap.subscribe((params) => {
      let id = this.paramhelper.decodeKey(params.get('userid'));
      let email = this.paramhelper.decodeKey(params.get('email'));
      this.id = id;
      this.email = email;
    });
    this.verifyemail();
  }

  verifyemail() {
    debugger;
    this.createemailverifyForm();
    this.spinner.showSpinner();
    this.authService.verifyemail(this.emailverify.value).subscribe(
      (next) => {
        this.alertify.success('Verified Successfully');
      },
      (error) => {
        console.log(error);
        this.alertify.error(error.error);
        this.spinner.hideSpinner();
      },
      () => {
        this.spinner.hideSpinner();
        this.router.navigate(['/auth/login/']);
      }
    );
  }
}
