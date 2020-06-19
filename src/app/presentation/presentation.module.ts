import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from './layout/breadcrumb/breadcrumb.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { RightsidebarComponent } from './layout/rightsidebar/rightsidebar.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { WINDOW_PROVIDERS } from './common/windowshelper/windows.service';
import { ContentLayoutComponent } from './layout/content-layout/content-layout.component';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [BreadcrumbComponent, FooterComponent, HeaderComponent, RightsidebarComponent, SidebarComponent, ContentLayoutComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxSpinnerModule,
    RouterModule,
    HttpClientModule,
    RouterModule,
    
   
  ],
  exports:[
    FormsModule,
    ReactiveFormsModule,
    BreadcrumbComponent, 
    FooterComponent, 
    HeaderComponent,
    RightsidebarComponent, 
    SidebarComponent,
    RouterModule,
    HttpClientModule,
    NgxSpinnerModule,
  ],
  providers: [
    WINDOW_PROVIDERS,
  ],
})
export class PresentationModule { }
