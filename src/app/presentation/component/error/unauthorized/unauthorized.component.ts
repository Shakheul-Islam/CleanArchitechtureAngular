import { Component, OnInit } from '@angular/core';
import { IPreviousRouteService } from 'src/app/application/iservices/irouteservice/ipreviousroute.service';

@Component({
  selector: 'app-unauthorized',
  templateUrl: './unauthorized.component.html',
  styleUrls: ['./unauthorized.component.css']
})
export class UnauthorizedComponent implements OnInit {
  public previousUrl: string;
  public homeUrl:string;
  constructor(
    private previousRouteService: IPreviousRouteService
  ) { }

  ngOnInit(): void {
    this.previousUrl = this.previousRouteService.getPreviousUrl();
    this.homeUrl ="/dashboard/default";
    
  }

}
