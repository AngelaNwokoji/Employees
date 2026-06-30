import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  user = {
    name: 'Admin User',
    email: 'admin@company.com',
    role: 'Administrator',
    department: 'Management',
    phone: '+1 (555) 000-0000',
    memberSince: 'January 2026',
  };
}
