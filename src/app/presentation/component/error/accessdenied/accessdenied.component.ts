import { Component, OnInit } from '@angular/core';
import { IPreviousRouteService } from 'src/app/application/iservices/irouteservice/ipreviousroute.service';

@Component({
  selector: 'app-accessdenied',
  templateUrl: './accessdenied.component.html',
  styleUrls: ['./accessdenied.component.css']
})
export class AccessdeniedComponent implements OnInit {

  public previousUrl: string;
  public homeUrl:string;
  constructor(
    private previousRouteService: IPreviousRouteService
  ) { }

  ngOnInit(): void {
    this.previousUrl = this.previousRouteService.getPreviousUrl();
    console.log(this.previousUrl);
    this.homeUrl ="/dashboard/default";
    
  }

}
