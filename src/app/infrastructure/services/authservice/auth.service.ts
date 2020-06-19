import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { JwtHelperService } from '@auth0/angular-jwt';
import { HttpClient } from '@angular/common/http';
import { map, mergeMap, take, filter, tap } from 'rxjs/operators';
import { Observable, from, BehaviorSubject } from 'rxjs';
import { json } from 'express';
import { Usermanager, MenuAccessList, Tokens } from 'src/app/domain/model/auth/usermanager';
import { IAuthService } from 'src/app/application/iservices/iauthservice/iauth.service';


@Injectable({
  providedIn: 'root'
})

export class AuthService extends IAuthService{
  baseUrl = environment.apiUrl + 'auth/';
  jwtHelper = new JwtHelperService();
  private readonly JWT_TOKEN = 'token';
  private readonly Access_Menu = 'accessmenu';
  private  userManager:Usermanager;
  decodedToken: any;
  rolelist : [] =[];
  menuAccessList : MenuAccessList[] = [];
  constructor(private http: HttpClient) { 
    super();
  }
  login(model: any) {
    debugger;
    return this.http.post(this.baseUrl + 'login', model).pipe(
      map((response: any) => {
        this.userManager = response;
        if (response) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('accessmenu', JSON.stringify(response.menuAccessList));
          this.decodedToken = this.jwtHelper.decodeToken(response.token);
        }

      })
    );
  }
  
  register(model: any) {
    return this.http.post(this.baseUrl + 'register', model);
  }
  
  forgetpassword(model: any) {
    return this.http.post(this.baseUrl + 'forgetpassword', model);
  }
  
  verifyemail(model: any) {
   
    return this.http.post(this.baseUrl + 'verifyemail',model);
  }
  
  changepassword(model: any) {
    return this.http.post(this.baseUrl + 'changepassword', model);
  }
  
  loggedIn() {
    const token = localStorage.getItem('token');
    return !this.jwtHelper.isTokenExpired(token);
  }
  
  roleMatch(allowedRoles): boolean {
    debugger;
    let isMatch = false;
    const userRoles = this.decodedToken.role as Array<string>;
    if (userRoles) {
      allowedRoles.forEach((element: string) => {
        if (userRoles.includes(element)) {
          isMatch = true;
          return;
        }
      });
    }
    return isMatch;
  }

  isRoleMatch(roleName : string): boolean{
    debugger;
    let roleMatch = false;
    const token = this.getAccessToken();
    let decToken = this.jwtHelper.decodeToken(token);
    let roles = decToken.role as Array<string>;
    if(roles.length > 0){
      if(roles.includes(roleName)){
        roleMatch =true;
      }
      return roleMatch;
    }
  }


  getAccessToken() {
    return localStorage.getItem(this.JWT_TOKEN);
  }
  getAccessMenuList() {
    const data = localStorage.getItem(this.Access_Menu);
    return data != null? JSON.parse(data) : [];
  }


 removeTokens() {
    localStorage.removeItem(this.JWT_TOKEN);
    localStorage.removeItem(this.Access_Menu);
  }

  CheckPermission(url: string): boolean {
    debugger;
    const menulist  = this.getAccessMenuList();
    const menu = menulist.filter(x=>x.url.includes(url)) 
    console.log(menu);
   if(menu.length > 0){
     return true;
   }
   else{
     return false;
   }
  }

  getRoles(){
    const token = this.getAccessToken();
    const decToken = this.jwtHelper.decodeToken(token);
    const roles = decToken.role as Array<string>;
    return roles;
  }

  setDecodeToken(){
    const Utoken=  this.getAccessToken();
    if(Utoken){
        this.decodedToken = this.jwtHelper.decodeToken(Utoken);
    }  
    return;
  }

  getProfileImage(){
    return this.http.get(environment.apiUrl + 'user/getprofileimage');
  }


}
