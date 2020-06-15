import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-content-layout',
  templateUrl: './content-layout.component.html',
  styleUrls: ['./content-layout.component.css']
})
export class ContentLayoutComponent implements OnInit {
  toggled: boolean = false;
  constructor() { }

  ngOnInit(): void {
  }


  menuToggleState(event){
    this.toggled = event;
  }

}
