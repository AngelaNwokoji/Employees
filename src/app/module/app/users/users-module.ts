import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { UsersDashboard } from './users-dashboard/users-dashboard';

const routes: Routes = [
  { path: '', component: UsersDashboard }
];

@NgModule({
  declarations: [UsersDashboard],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)],
})
export class UsersModule {}
