import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { IPreviousRouteService } from 'src/app/application/iservices/irouteservice/ipreviousroute.service';

@Injectable()
export class PreviousRouteService extends IPreviousRouteService{

  private previousUrl: string;
  private currentUrl: string;

  constructor(private router: Router) {
    super();
    this.currentUrl = this.router.url;
    router.events.subscribe(event => {
        debugger;
      if (event instanceof NavigationEnd) {        
        this.previousUrl = this.currentUrl;
        this.currentUrl = event.url;
      };
    });
  }

  public getPreviousUrl() {
    return this.previousUrl;
  }    
  public getCurrentUrl() {
    return this.currentUrl;
  } 
}