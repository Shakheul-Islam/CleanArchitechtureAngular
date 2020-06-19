import { Component, OnInit } from '@angular/core';
import { Pagination, PaginatedResult } from 'src/app/application/common/helpers/pagination/pagination';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Router, ActivatedRoute } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { IUserService } from 'src/app/application/iservices/iuserservice/iuser.service';
import { User, UserVM } from 'src/app/domain/model/user/user';
import { UsercreateComponent } from '../usercreate/usercreate.component';
import { PageSizeArray } from 'src/app/application/common/helpers/pagination/pagesizemodel';
@Component({
  selector: 'app-userlist',
  templateUrl: './userlist.component.html',
  styleUrls: ['./userlist.component.css']
})
export class UserlistComponent implements OnInit {
  spinnerName = 'listSpinner';
  totalCount:number;
  pageNumber:number;
  pageSize:number;
  pagination:Pagination;
  pageSizeParams = PageSizeArray;
  userName:string ="";
  users: User[];
  bsModalRef: BsModalRef;

  constructor(
    private alertify: AlertifyService,
    private userService: IUserService,
    private router: Router,
    private route: ActivatedRoute,
    private spinner: SpinnerService,
    private modalService: BsModalService
  ) { }

  ngOnInit(): void {
    this.route.data.subscribe(data=>{
      this.users = data['users'].result;
      this.pagination = data['users'].pagination;
    })
    this.userName = this.userName != "" ? this.userName:"";
    this.pageSize = this.pagination.itemsPerPage;
  }

  
  loadUser() {
    this.spinner.showSpinner(this.spinnerName);
    this.userService.getuser(this.pagination.currentPage,this.pagination.itemsPerPage, this.userName).subscribe((res: PaginatedResult<User[]>) => {
      this.users = res.result;
      this.pagination=res.pagination;
      console.log(res);
      this.spinner.hideSpinner(this.spinnerName);
    }, error => {
      this.alertify.error('Failed to load user !');
      this.spinner.hideSpinner(this.spinnerName);
    });
  }

  createUser() {
    this.bsModalRef = this.modalService.show(UsercreateComponent,  {
      initialState: {
        title: 'Create User',
      },
      backdrop: true,
      ignoreBackdropClick: true,
      class: 'modal-lg'
    });

    this.bsModalRef.content.userToCreate.subscribe((user: UserVM) => {
      const userToCreate = user;
      console.log(userToCreate);
      if (userToCreate) {
        userToCreate.id = 0;
        this.userService.createuser(userToCreate).subscribe(() => {
          this.alertify.success('User created successfully');
          this.loadUser();
        }, error => {
          this.alertify.error('Failed to create User!');
          console.log(error);
        });
      }
    });
  }

  
  editUser(user: User) {
    debugger;
    this.bsModalRef = this.modalService.show(UsercreateComponent,  {
      initialState: {
        title: 'Update User',
        user
      },
      backdrop: true,
      ignoreBackdropClick: true,
      class: 'modal-lg'
    });

    this.bsModalRef.content.userToCreate.subscribe((updatedUser: UserVM) => {
      const userToCreate = updatedUser;
      if (userToCreate) {
        this.userService.createuser(userToCreate).subscribe(() => {
          this.alertify.success('User update successfully');
          this.loadUser();
        }, error => {
          this.alertify.error('Failed to update user!');
          console.log(error);
        });
      }
    });
  }

  deleteUser(id: number) {
    this.alertify.confirm('Are you sure you want to delete this item', () => {
      this.spinner.showSpinner(this.spinnerName);
      this.userService.deleteUser(id).subscribe(() => {
        this.alertify.success('User deleted successfully');
        this.loadUser();
      }, error => {
        this.alertify.error('Failed to delete User');
        console.log(error);
      });
    });
  }

  pageChanged(event: any): void {
    this.pagination.currentPage = event.page;
    this.loadUser();
  }

  resetFilters(){
    this.userName ="";
    this.loadUser();
  }

OnChange(event) {
    debugger;
    const value = event.target.value;
    this.pagination.itemsPerPage = value;
    this.loadUser();
 }
 onKey(event: any) {
  this.userName = event.target.value;
  this.loadUser();
}
}
