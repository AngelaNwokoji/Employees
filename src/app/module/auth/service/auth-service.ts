import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  BASE_URL:string = "https://emp-sys.augustinebenard14.workers.dev/api"
  constructor(
    private http: HttpClient
  ){}

  registerCompany(payload:any){
    return this.http.post(`${this.BASE_URL}/companies/signup`,payload)
  }
  adminLogin(payload:any){
    return this.http.post(`${this.BASE_URL}/admin/login`,payload)
  }
}
