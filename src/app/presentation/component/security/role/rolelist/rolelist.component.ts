import { Component, OnInit } from '@angular/core';
import { RoleVM } from 'src/app/domain/model/role/rolevm';
import { Pagination, PaginatedResult } from 'src/app/application/common/helpers/pagination/pagination';
import { PageSizeArray } from 'src/app/application/common/helpers/pagination/pagesizemodel';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { IRoleService } from 'src/app/application/iservices/iroleservice/irole.service';
import { Router, ActivatedRoute } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { RolecreateComponent } from '../rolecreate/rolecreate.component';

@Component({
  selector: 'app-rolelist',
  templateUrl: './rolelist.component.html',
  styleUrls: ['./rolelist.component.css']
})
export class RolelistComponent implements OnInit {
  spinnerName = 'listSpinner';
  roles:RoleVM[];
  totalCount:number;
  pageNumber:number;
  pageSize:number;
  pagination:Pagination;
  roleName:string ="";
  pageSizeParams = PageSizeArray;
  bsModalRef: BsModalRef;

  constructor(
    private alertify: AlertifyService,
    private roleService: IRoleService,
    private router: Router,
    private route: ActivatedRoute,
    private spinner: SpinnerService,
    private modalService: BsModalService
  ) { }

  ngOnInit(): void {
    this.route.data.subscribe(data=>{
      this.roles = data['roles'].result;
      this.pagination = data['roles'].pagination;
    })
    this.roleName = this.roleName != "" ? this.roleName:"";
    this.pageSize = this.pagination.itemsPerPage;
  }

    
  loadRole() {
    this.spinner.showSpinner(this.spinnerName);
    this.roleService.getallroles(this.pagination.currentPage,this.pagination.itemsPerPage, this.roleName).subscribe((res: PaginatedResult<RoleVM[]>) => {
      this.roles = res.result;
      this.pagination=res.pagination;
      this.spinner.hideSpinner(this.spinnerName);
    }, error => {
      this.alertify.error('Failed to load role !');
      this.spinner.hideSpinner(this.spinnerName);
    });
  }


  createRole() {
    this.bsModalRef = this.modalService.show(RolecreateComponent,  {
      initialState: {
        title: 'Create Role',
      },
      backdrop: true,
      ignoreBackdropClick: true,
      class: 'modal-md'
    });

    this.bsModalRef.content.roleToCreate.subscribe((role: RoleVM) => {
      const roleToCreate = role;
      if (roleToCreate) {
        roleToCreate.id = 0;
        this.roleService.createrole(roleToCreate).subscribe(() => {
          this.alertify.success('Role created successfully');
          this.loadRole();
        }, error => {
          this.alertify.error('Failed to create Role!');
          console.log(error);
        });
      }
    });
  }

  editRole(role: RoleVM) {
    debugger;
    console.log(role);
    this.bsModalRef = this.modalService.show(RolecreateComponent,  {
      initialState: {
        title: 'Update role',
        role
      },
      backdrop: true,
      ignoreBackdropClick: true,
      class: 'modal-md'
    });

    this.bsModalRef.content.roleToCreate.subscribe((updatedrole: RoleVM) => {
      const roleToCreate = updatedrole;
      if (roleToCreate) {
        this.roleService.createrole(roleToCreate).subscribe(() => {
          this.alertify.success('Role update successfully');
          this.loadRole();
        }, error => {
          this.alertify.error('Failed to update role!');
          console.log(error);
        });
      }
    });
  }

  deleteRole(id: number) {
    this.alertify.confirm('Are you sure you want to delete this item', () => {
      this.roleService.deleterole(id).subscribe(() => {
        this.alertify.success('role deleted successfully');
        this.loadRole();
      }, error => {
        this.alertify.error('Failed to delete role');
        console.log(error);
      });
    });
  }


  pageChanged(event: any): void {
    this.pagination.currentPage = event.page;
    this.loadRole();
  }

  resetFilters(){

    this.roleName ="";
    this.loadRole();

  }

OnChange(event) {
    debugger;
    const value = event.target.value;
    this.pagination.itemsPerPage = value;
    this.loadRole();
 }
 onKey(event: any) { // without type info
  this.roleName = event.target.value;
  this.loadRole();
}

  

}
