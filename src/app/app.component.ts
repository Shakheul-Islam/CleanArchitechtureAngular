import { Component, OnInit } from '@angular/core';
import { IAuthService } from './application/iservices/iauthservice/iauth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  constructor(private authService: IAuthService) {
  
    
  }
  ngOnInit(): void {
    this.authService.setDecodeToken();
  }
  title = 'bookstore';
}
