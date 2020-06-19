import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ContentLayoutComponent } from './presentation/layout/content-layout/content-layout.component';


const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },

  {
    path: 'register',
    redirectTo: 'auth/register',
    pathMatch: 'full'
  },
  {
    path: 'forgetpassword',
    redirectTo: 'auth/forgetpassword',
    pathMatch: 'full'
  },
  {
    path: '',
    component: ContentLayoutComponent,
    runGuardsAndResolvers: 'always',
    children: [
      {
        path: 'dashboard',
        data: {
          title: 'Dashboard',
          breadcrumb: 'Dashboard'
        },
        loadChildren: () =>
          import('./presentation/component/dashboard/dashboard.module').then(
            m => m.DashboardModule
          )
      },
      {
        path: 'security',
        data: {
          title: 'Security',
          breadcrumb: 'Security'
        },
        loadChildren: () =>
          import('./presentation/component/security/security.module').then(
            m => m.SecurityModule
          )
      }, 
    ]
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./presentation/component/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'error',
    data: {
      title: 'Error',
      breadcrumb: 'Error'
    },
    loadChildren: () =>
      import('./presentation/component/error/error.module').then(m => m.ErrorModule)
  },
  {
    path: '**',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{
    scrollPositionRestoration: 'enabled',
    initialNavigation: 'enabled'
})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
