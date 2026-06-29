import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { App } from './app';


const routes: Routes = [
    {path: '', component: App},
    {path: 'company', loadChildren: () => import('../app/module/auth/signup/signup-module').then(m => m.SignupModule)},
    {path: 'company', loadChildren: ()=> import('../app/module/auth/login/login-module').then(m => m.LoginModule)}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
