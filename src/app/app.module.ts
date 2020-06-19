import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ApplicationModule } from './application/application.module';
import { DomainModule } from './domain/domain.module';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { PresentationModule } from './presentation/presentation.module';
import { WINDOW_PROVIDERS } from './presentation/common/windowshelper/windows.service';
import { SpinnerService } from './application/common/spinner/spinner.service';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { TokenInterceptor } from './presentation/common/interceptors/authorize.interceptor';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { ModalModule} from 'ngx-bootstrap/modal';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { JwtModule } from '@auth0/angular-jwt';
import { IPreviousRouteService } from './application/iservices/irouteservice/ipreviousroute.service';
import { PreviousRouteService } from './infrastructure/services/routeservice/previousroute.service';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

export function tokenGetter() {
  return localStorage.getItem('token');
}
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserAnimationsModule,
    BrowserModule.withServerTransition({ appId: 'serverApp' }),
    AppRoutingModule,
    ApplicationModule,
    DomainModule,
    InfrastructureModule,
    PresentationModule,
    NgbModule,
    ModalModule.forRoot(),
    PaginationModule.forRoot(),
    BsDatepickerModule.forRoot(),
    JwtModule.forRoot({
      config: {
        tokenGetter,
         whitelistedDomains: ['localhost:56343'],
         blacklistedRoutes: ['localhost:56343/api/auth']
      }
   }),
 

  ],
  providers: [
    WINDOW_PROVIDERS,
    SpinnerService,
    {
      provide: IPreviousRouteService,
      useClass: PreviousRouteService
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
