import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { EmployeesDashboard } from './employees-dashboard/employees-dashboard';

const routes: Routes = [
  { path: '', component: EmployeesDashboard }
];

@NgModule({
  declarations: [EmployeesDashboard],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)],
})
export class EmployeesModule {}
