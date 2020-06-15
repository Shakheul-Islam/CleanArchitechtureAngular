import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-right-sidebar',
  templateUrl: './rightsidebar.component.html',
  styleUrls: ['./rightsidebar.component.css']
})
export class RightsidebarComponent implements OnInit {
  public rightbarisOpen = false;
  constructor() { }

  ngOnInit(): void {
  }
  togglerightbar() {
    this.rightbarisOpen = !this.rightbarisOpen;
  }

}
