import { Component, OnInit, Input, ViewEncapsulation} from '@angular/core';
import { User } from 'src/app/domain/model/auth/usermanager';
import { environment } from 'src/environments/environment';
import { Menu } from 'src/app/domain/model/menu/menu';
import { Router, NavigationEnd } from '@angular/router';
import { INavService } from 'src/app/application/iservices/inavservice/inav.service';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';
import { IPermissionService } from 'src/app/application/iservices/ipermissionservice/ipermission.service';


@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class SidebarComponent implements OnInit{
  public menuItems: Menu[];
  public userMenuStatus = true;
  public filebaseUrl:string =environment.fileUrl;
  @Input() user: User;
  public url: any;
  constructor(
    private router: Router, 
    public navServices: INavService,
    public authService: IAuthService,
    public permissionService: IPermissionService 
  ) {
    this.loadMenu();
    this.permissionService.permissionChanged.subscribe(item =>this.OnChangedPermission(item))
   }

  ngOnInit(): void {
  }
 
  loadMenu(){

    this.navServices.getAllViews().subscribe(menuItems => {
      console.log(menuItems);
      this.menuItems = menuItems
      this.router.events.subscribe((event) => {
        if (event instanceof NavigationEnd) {
          menuItems.filter(items => {
            if (items.url === event.url)
              this.setNavActive(items)
            if (!items.subMenuList) return false
            items.subMenuList.filter(subItems => {
              if (subItems.url === event.url)
                this.setNavActive(subItems)
              if (!subItems.subMenuList) return false
              subItems.subMenuList.filter(subSubItems => {
                if (subSubItems.url === event.url)
                  this.setNavActive(subSubItems)
              })
            })
          })
        }
      })
    })
  }

    // Active Nave state
    setNavActive(item) {
      this.menuItems.filter(menuItem => {
        if (menuItem !== item)
          menuItem.active = false
        if (menuItem.subMenuList && menuItem.subMenuList.includes(item))
          menuItem.active = true
        if (menuItem.subMenuList) {
          menuItem.subMenuList.filter(submenuItems => {
            if (submenuItems.subMenuList && submenuItems.subMenuList.includes(item)) {
              menuItem.active = true
              submenuItems.active = true
            }
          })
        }
      })
    }


   // Click Toggle menu
   toggletNavActive(item) {
     debugger;
    if (!item.active) {
      this.menuItems.forEach(a => {
        if (this.menuItems.includes(item))
          a.active = false
        if (!a.subMenuList) return false
        a.subMenuList.forEach(b => {
          if (a.subMenuList.includes(item)) {
            b.active = false
          }
        })
      });
    }
    item.active = !item.active
  }

  // Fileupload
  readUrl(event: any) {
    if (event.target.files.length === 0)
      return;
    // Image upload validation
    const mimeType = event.target.files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }
    // Image upload
    const reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (_event) => {
      this.url = reader.result;
    }
  }

  OnChangedPermission(item : boolean){
    if(item)
    {
     this.loadMenu();
    }
  }



  collapsedUserMenu(){
    this.userMenuStatus = !this.userMenuStatus;
  }

}
