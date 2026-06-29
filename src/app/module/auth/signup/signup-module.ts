import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Signup } from './signup';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
const routes: Routes = [
  {
    path: 'signup',
    component: Signup
  }
];
@NgModule({
  declarations: [Signup],
  imports: [CommonModule,RouterModule.forChild(routes),ReactiveFormsModule],
})
export class SignupModule {}
