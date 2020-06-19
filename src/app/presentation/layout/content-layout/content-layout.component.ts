import { Component, OnInit} from '@angular/core';
import { User } from 'src/app/domain/model/auth/usermanager';
import { environment } from 'src/environments/environment';


@Component({
  selector: 'app-content-layout',
  templateUrl: './content-layout.component.html',
  styleUrls: ['./content-layout.component.css']
})
export class ContentLayoutComponent implements OnInit {
  

  public user: User;
  toggled: boolean = false;
  constructor() { }

  ngOnInit(): void {
    this.user ={
      userName :"",
      email:"",
      id:0,
      profileImage:"",
      phoneNumber:""
    };
  }


  menuToggleState(event){
    this.toggled = event;
  }

  setUserName(user: User){
    this.user = user;
  }

}
