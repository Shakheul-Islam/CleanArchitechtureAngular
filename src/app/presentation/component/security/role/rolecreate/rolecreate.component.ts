import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { RoleVM } from 'src/app/domain/model/role/rolevm';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { IRoleService } from 'src/app/application/iservices/iroleservice/irole.service';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';

@Component({
  selector: 'app-rolecreate',
  templateUrl: './rolecreate.component.html',
  styleUrls: ['./rolecreate.component.css']
})
export class RolecreateComponent implements OnInit {
  roleForm: FormGroup;
  role: RoleVM;
  spinnerName = 'createSpinner';
  title:string;
  @Output() roleToCreate = new EventEmitter();
  constructor(
    private fb: FormBuilder,
    public bsModalRef: BsModalRef,
    private userService: IRoleService,
    private spinner: SpinnerService
  ) { }

  ngOnInit(): void {
    this.CreateRoleForm();
  }
  
  CreateRoleForm() {
    debugger;
    if (this.role) {
      this.roleForm = this.fb.group({
        id: [this.role.id],
        name: [this.role.name, Validators.required],
      });
    } else {
      this.roleForm = this.fb.group({
        id: ['0'],
        name: [null, Validators.required],
      });
    }
  }

  onSubmit(): void {
    console.log(this.role);
    this.roleToCreate.emit(this.roleForm.value);
    this.bsModalRef.hide();
  }

  onClear(): void {
    this.roleForm.reset();
  }

}
