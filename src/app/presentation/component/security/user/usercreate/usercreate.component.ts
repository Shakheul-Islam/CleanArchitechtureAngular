import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, FormControl } from '@angular/forms';
import { UserVM, UserStatusType } from 'src/app/domain/model/user/user';
import { RoleVM } from 'src/app/domain/model/role/rolevm';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { IUserService } from 'src/app/application/iservices/iuserservice/iuser.service';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { IRoleService } from 'src/app/application/iservices/iroleservice/irole.service';

@Component({
  selector: 'app-usercreate',
  templateUrl: './usercreate.component.html',
  styleUrls: ['./usercreate.component.css']
})
export class UsercreateComponent implements OnInit {
  bsValue = new Date();
  userForm : FormGroup;
  user:UserVM;
  spinnerName = 'createSpinner';
  rolelist:RoleVM[];
  selectedrole =[];
  userstatuslist:UserStatusType[];
  selectedstatusvalue:number = null;
  title:string;
  @Output() userToCreate = new EventEmitter();
  constructor(
    private fb: FormBuilder,
    public bsModalRef: BsModalRef,
    private userService: IUserService,
    private roleService: IRoleService,
    private spinner: SpinnerService
  ) { }

  ngOnInit(){
    this.loadRoles();
    this.loadUserStatusType();
    this.crateUserForm();

  }

  loadRoles() {
    this.roleService.getroles().subscribe((data:RoleVM[]) => {
      this.rolelist = data;
    }, error => { });
  }

  loadUserStatusType(){
    this.userService.getUserStatusType().subscribe((data:UserStatusType[]) => {
      this.userstatuslist = data;
    }, error => { });
  }

  crateUserForm() {
    debugger;
    if (this.user) {
      this.selectedrole = this.user.role;
      this.selectedstatusvalue =this.user.status;
      this.userForm = this.fb.group({
        id: [this.user.id],
        firstName: [this.user.firstName, Validators.required],
        lastName: [this.user.lastName, Validators.required],
        userName: [this.user.userName, Validators.required],
        email: [this.user.email, [Validators.required,Validators.email]],
        status: [this.user.status,Validators.required],
        role:this.fb.array(this.user.role, [Validators.required]),
      });

      console.log(this.userForm.value);
    } else {
      this.userForm = this.fb.group({
        id: ['0'],
        firstName:[null,Validators.required],
        lastName:[null,Validators.required],
        userName: [null,Validators.required],
        email:[null,[Validators.required,Validators.email]],
        password: [null, [Validators.required,Validators.minLength(5)]],
        confirmPassword: [null,Validators.required],
        status: [null,Validators.required],
        role:this.fb.array([], [Validators.required])
      });
    }
  }


  onSubmit(): void {
    console.log(this.userForm.value);
    this.userToCreate.emit(this.userForm.value);
    this.bsModalRef.hide();
  }

  onClear(): void {
    this.userForm.reset();
  }

  
  onCheckboxChange(e) {
    const checkArray: FormArray = this.userForm.get('role') as FormArray;
debugger;
    if (e.target.checked) {
      checkArray.push(new FormControl(e.target.value));
      console.log(checkArray);
    } else {
      let i: number = 0;
      checkArray.controls.forEach((item: FormControl) => {
        if (item.value == e.target.value) {
          checkArray.removeAt(i);
          console.log(checkArray);
          return;
        }
        i++;
      });
    }
  }



    OnChange(event) {
    const value = event.target.value;
    let statusddl = this.userForm.get('status');
    statusddl = event.target.value;
    this.selectedstatusvalue = value;
    console.log(value);
 }

}
