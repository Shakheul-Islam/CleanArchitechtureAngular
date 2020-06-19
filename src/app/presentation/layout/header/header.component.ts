import { Component, OnInit, Output, EventEmitter, Inject, HostListener, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { WINDOW } from '../../common/windowshelper/windows.service';
import { INavService } from 'src/app/application/iservices/inavservice/inav.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Router } from '@angular/router';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { User } from 'src/app/domain/model/auth/usermanager';
import { environment } from 'src/environments/environment';



@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
 public collapseSidebar: boolean = false;
 public userinfostate: boolean = false;
 public NotificationCollapsedState: boolean = false;
 public mailCollapsedState: boolean = false;
 public screenWidth: any;
 public user: User;
 public filebaseUrl:string =environment.fileUrl;
 @ViewChild('userButton') userButton: ElementRef;
 @ViewChild('notButton') notButton: ElementRef;
 @ViewChild('emailButton') emailButton: ElementRef;

 @Output() notifySidebarToggledEvent: EventEmitter<boolean> = new EventEmitter<boolean>();
 @Output() notifyuserDetails: EventEmitter<User> = new EventEmitter<User>();
 
  constructor(@Inject(WINDOW) private window,
    public navServices: INavService,
    private alertify: AlertifyService,
    private router: Router,
    private renderer: Renderer2,
    private authservice: IAuthService) {
    this.onResize();
    if (this.screenWidth < 768) {
      this.collapseSidebar = true;
    }
    else{
      this.collapseSidebar = false;
    }

    this.renderer.listen('window', 'click', (e: Event) => {
      if (!this.notButton.nativeElement.contains(e.target) && !this.userButton.nativeElement.contains(e.target) && !this.emailButton.nativeElement.contains(e.target)) {
        this.userinfostate = false;
        this.NotificationCollapsedState = false;
        this.mailCollapsedState = false;
      }
    });

   }

  ngOnInit(): void {
    this.user ={
      userName :"",
      email:"",
      id:0,
      profileImage:"",
      phoneNumber:""
    };
    this.loadProfileImage();
  }

  loadProfileImage(){
    this.authservice.getProfileImage().subscribe((data: User) => {
      this.user = data;
      this.notifyuserDetails.emit(data);
      console.log(data);
    }, error => {
        console.log(error.error)
    });
  }

  toggleSidebar(){
    this.collapseSidebar = !this.collapseSidebar;
    this.notifySidebarToggledEvent.emit(this.collapseSidebar);
  }

  collapseUserInfo() {
    this.userinfostate = !this.userinfostate;
    this.NotificationCollapsedState = false;
    this.mailCollapsedState = false;
  }

  notificationCollapsed() {
    this.NotificationCollapsedState = !this.NotificationCollapsedState;
    this.userinfostate = false;
    this.mailCollapsedState = false;
  }
  mailCollapsed() {
    this.mailCollapsedState = !this.mailCollapsedState;
    this.userinfostate = false;
    this.NotificationCollapsedState = false;
  }

  logOut(){
    this.authservice.removeTokens();
    this.alertify.success('loged out');
    this.router.navigate(['/login']);
  }
  
  // Windows width
  @HostListener('window:resize', ['$event'])
  onResize(event?) {
    this.screenWidth = window.innerWidth;
    console.log(this.screenWidth);
  }
}
