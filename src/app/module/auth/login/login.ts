import { Component, inject, OnInit } from '@angular/core';
import { Ilogin } from '../auth.model';
import { AuthService } from '../service/auth-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
    toastr = inject(ToastrService);

loginForm : Ilogin = {
  email: '',
  password: ''
}
 companyLoginDetails: any[]=[]

 constructor(
   private authService: AuthService
 ){}
  ngOnInit(): void {
    
  }
  submitLoginDetails(){
    console.log(this.loginForm)
    this.authService.adminLogin(this.loginForm).subscribe((res:any) => {
      console.log("Response : ", res)
      this.companyLoginDetails = res
      console.log(this.companyLoginDetails)
      this.toastr.success('Login successful')
    })
  }
}
