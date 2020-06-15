import { Injectable, Inject, HostListener } from '@angular/core';
import { WINDOW } from '../windowshelper/windows.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NavscreenService {
  public screenWidth: any;
  public collapseSidebar = false;
  constructor(@Inject(WINDOW) private window,private http: HttpClient) 
  { 
    this.onResize();
    if (this.screenWidth < 720) {
      this.collapseSidebar = true;
    }
  }
    // Windows width
    @HostListener('window:resize', ['$event'])
    onResize(event?) {
      this.screenWidth = window.innerWidth;
    }
}
