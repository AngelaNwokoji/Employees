import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Login } from './login';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  {
    path: 'login',
    component: Login
  }
]
@NgModule({
  declarations: [Login],
  imports: [CommonModule,RouterModule.forChild(routes),FormsModule]
})

export class LoginModule {}
