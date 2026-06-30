import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../service/auth-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup implements OnInit {
  toastr = inject(ToastrService);

  CompanyForm!: FormGroup
  companies: any[] = []
  showPassword = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.formInitializer()
  }

  formInitializer() {
    this.CompanyForm = this.formBuilder.group({
      companyName: ['', [Validators.required]],
      companyEmail: ['', [Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')]],
      adminName: ['', [Validators.required]],
      adminEmail: ['', [Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')]],
      adminPasswordPlain: ['', [Validators.required, Validators.pattern(/^.{8,}$/)]]

    })
  }

  saveCompany() {
    this.authService.registerCompany(this.CompanyForm.value).subscribe((res: any) => {
      console.log("Response :", res)
      this.companies = res
      console.log(this.companies)
      this.toastr.success("Account successfully created")
      this.router.navigateByUrl('company/login')
    },

      (err: any) => {
        console.log("error", err.error)
        this.toastr.error(err.error.error)
      }
    )
  }
  get companyNameControl() {
    return this.CompanyForm?.get('companyName')
  }
  get companyEmailControl() {
    return this.CompanyForm?.get('companyEmail')
  }
  get adminNameControl() {
    return this.CompanyForm?.get('adminName')
  }
  get adminEmailControl() {
    return this.CompanyForm?.get('adminEmail')
  }
  get adminPasswordControl() {
    return this.CompanyForm?.get('adminPasswordPlain')
  }
}
