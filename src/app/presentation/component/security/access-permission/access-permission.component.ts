import { Component, OnInit } from '@angular/core';
import { RoleVM } from 'src/app/domain/model/role/rolevm';
import { AccessPermissionVM } from 'src/app/domain/model/permission/permissionVM';
import { FormGroup, FormBuilder } from '@angular/forms';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { IPermissionService } from 'src/app/application/iservices/ipermissionservice/ipermission.service';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { Router, ActivatedRoute } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { IRoleService } from 'src/app/application/iservices/iroleservice/irole.service';
import { map } from 'rxjs/operators';

//importing jquery treegrid
import '../../../common/js/globals';
import '../../../../../../node_modules/jquery-treegrid/js/jquery.treegrid';
import '../../../../../../node_modules/jquery-treegrid/js/jquery.cookie';
import '../../../../../../node_modules/jquery-treegrid/js/jquery.treegrid.bootstrap3';


@Component({
  selector: 'app-access-permission',
  templateUrl: './access-permission.component.html',
  styleUrls: ['./access-permission.component.css']
})
export class AccessPermissionComponent implements OnInit {
  ddlspinnerName = "loadSpinner";
  spinnerName = 'listSpinner';
  public rolelist: RoleVM[];
  public accessPermissionVM: AccessPermissionVM[];
  public permissionForm: FormGroup;
  showViewListStatus: boolean;
  width: string = "100%";
  roleName:string = "";

  constructor(
    private fb: FormBuilder,
    private alertify: AlertifyService,
    private permissionService: IPermissionService,
    private  authService:IAuthService,
    private roleService : IRoleService,
    private router: Router,
    private route: ActivatedRoute,
    private spinner: SpinnerService
  ) { }

  ngOnInit(): void {
    this.showViewListStatus = false;
    this.loadRole();
  }
    // ********* Loading role for dropdown***********
    loadRole() {
      this.spinner.showSpinner(this.ddlspinnerName);
      this.roleService.getroles().subscribe((data: RoleVM[]) => {
        this.rolelist = data;
        console.log(data);
        this.spinner.hideSpinner(this.ddlspinnerName);
      }, error => {
        this.spinner.hideSpinner(this.ddlspinnerName);
        console.log(error);
      });
    }

    // ********* Change event for role dropdown ***********
  OnChange(event) {
    debugger;
    var roleId = event.target.value;
    if (roleId < 1) {
      this.showViewListStatus = false;
      return;
    }
    this.roleName = this.getRoleName(roleId);
    this.showViewListStatus = true;
    this.loadViewList(roleId);
  }

 // ********* Loading access views list according to the role id ***********
  loadViewList(roleId: string) {
    debugger;
    this.spinner.showSpinner(this.spinnerName);
    this.permissionService.getAccessViews(roleId)
      .pipe(
        map(response => {
          return response.body;
        }))
      .subscribe((data: AccessPermissionVM[]) => {
        this.accessPermissionVM = data.sort((a, b) => a.displayOrder > b.displayOrder ? 1 : -1);
        console.log(this.accessPermissionVM);
        this.initialize();
        this.spinner.hideSpinner(this.spinnerName);
      }, error => {
        this.spinner.hideSpinner(this.spinnerName);
        this.showViewListStatus = false;
        console.log(error);
      });

  }

 // ********* single checkbox checked event for set the permission according to the role ***********
  checkChange(event, item: any, type: number) {
debugger;
   this.spinner.showSpinner(this.spinnerName);
   let state:Boolean = event.target.checked;
    this.permissionForm = this.fb.group({
      id: [item.viewAccessId],
      viewId: [item.authViewId],
      roleId: [item.roleId],
      type: [type],
      checked: [event.target.checked]
    });

    this.setSingleCheckedState(state,type,item);

    this.permissionService.savePermission(this.permissionForm.value)
    .subscribe((response:any)=>{
      debugger;
      if(response.result){
        if(item.viewAccessId == 0){
          item.viewAccessId = response.id;
          console.log(item.viewAccessId);
        }
        this.setSingleCheckedState(state,type,item);
        this.ClearPermissionForm();
        this.alertify.success(response.message);
        this.notifyChanges(response.result);
        this.spinner.hideSpinner(this.spinnerName);
      }
      else{
        this.setSingleCheckedState(!state,type,item);
        this.ClearPermissionForm();
        this.alertify.error(response.message);
        this.spinner.hideSpinner(this.spinnerName);
      }
    },
    error=>{
      this.setSingleCheckedState(!state,type,item);
      this.ClearPermissionForm();
      this.alertify.error("Something went worng");
      this.spinner.hideSpinner(this.spinnerName);
    });

  }

  notifyChanges(result : boolean)
  {
    debugger;
    const isRoleMatch = this.authService.isRoleMatch(this.roleName);     
    if(isRoleMatch){
      this.permissionService.notifyEvent(result);
    }
     
  }


  setSingleCheckedState(state,type,item){
    if(type == 1){
      item.canRead =state;
    }
    if(type == 2){
      item.canCreate =state;
    }
    if(type == 3){
      item.canUpdate =state;
    }
    if(type == 4){
      item.canDelete =state;
    }
  }

   // ********* multicheckbox checked event for set the permission according to the role ***********
  checkChangeAll(event, item: any, type: number) {
    this.spinner.showSpinner(this.spinnerName);
    let state:Boolean = event.target.checked;
    this.permissionForm = this.fb.group({
      id: [item.viewAccessId],
      viewId: [item.authViewId],
      roleId: [item.roleId],
      type: [type],
      checked: [event.target.checked]
    });

    this.permissionService.savePermission(this.permissionForm.value)
    .subscribe((response:any)=>{
      if(response.result){
        debugger
        if(item.viewAccessId == 0){
          item.viewAccessId = response.id;
          console.log(item.viewAccessId);
        }
        this.setMultiCheckedState(state,item);
        this.ClearPermissionForm();
        this.alertify.success(response.message);
        this.notifyChanges(response.result);
        this.spinner.hideSpinner(this.spinnerName);
      }
      else{
        event.target.checked = !event.target.checked;
        this.ClearPermissionForm();
        this.alertify.error(response.message);
        this.spinner.hideSpinner(this.spinnerName);
      }
    },error=>{
      event.target.checked = !event.target.checked;
      this.ClearPermissionForm();
      this.alertify.error("Something went worng!!");
      this.spinner.hideSpinner(this.spinnerName);
    });
  }

  setMultiCheckedState(state,item){
    item.canRead = state;
    item.canCreate = state;
    item.canUpdate = state;
    item.canDelete = state;
  }

  getRoleName(roleId:number){
    var data =  this.rolelist.filter(function(role) {
      return role.id == roleId;
    });
    return data[0].name;
  }

  ClearPermissionForm(){
    this.permissionForm.reset();
  }

   // ********* Initialize the treetabel view ***********
  initialize() {
    (<any>$)(document).ready(function () {
      (<any>$)('.tree').treegrid({
        'initialState': 'collapsed',
        'saveState': true,
        expanderExpandedClass: 'zmdi zmdi-minus',
        expanderCollapsedClass: 'zmdi zmdi-plus'
      });
    });
  }

  sortData(data : any){
   return  data.sort((a, b) => a.displayOrder > b.displayOrder ? 1 : -1);
  }

}
