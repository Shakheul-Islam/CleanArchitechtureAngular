import { Component, OnInit } from '@angular/core';
import { Pagination } from 'src/app/application/common/helpers/pagination/pagination';
import { User } from 'src/app/domain/model/auth/usermanager';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Router } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { BsModalService } from 'ngx-bootstrap/modal';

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
  userName:string ="";
  users: User[];

  constructor(
    private alertify: AlertifyService,
    // private userService: IUserService,
    private router: Router,
    private spinner: SpinnerService,
    private modalService: BsModalService
  ) { }

  ngOnInit(): void {
  }

}
