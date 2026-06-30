import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardLayout } from './layout/layout';
import { Sidebar } from './layout/sidebar/sidebar';
import { Header } from './layout/header/header';
import { DashboardHome } from './home/home';
import { Profile } from './profile/profile';

const routes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: DashboardHome },
      { path: 'profile', component: Profile },
      {
        path: 'employees',
        loadChildren: () =>
          import('./employees/employees-module').then(m => m.EmployeesModule),
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./users/users-module').then(m => m.UsersModule),
      },
    ],
  },
];

@NgModule({
  declarations: [DashboardLayout, Sidebar, Header, DashboardHome, Profile],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class DashboardModule {}
