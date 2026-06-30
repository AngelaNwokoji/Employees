import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./module/home/home-module').then(m => m.HomeModule),
  },
  {
    path: 'company',
    loadChildren: () => import('./module/auth/auth-module').then(m => m.AuthModule),
  },
  {
    path: 'app',
    loadChildren: () => import('./module/app/dashboard-module').then(m => m.DashboardModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
