import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

export interface NavItem {
  label: string;
  route: string;
  icon: string;
  exact?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  @Input() isOpen = false;

  navItems: NavItem[] = [
    { label: 'Dashboard',        route: '/app/home',      icon: 'fa-solid fa-gauge-high', exact: true },
    { label: 'Manage Employees', route: '/app/employees', icon: 'fa-solid fa-users' },
    { label: 'Manage Users',     route: '/app/users',     icon: 'fa-solid fa-user' },
  ];

  user = {
    name: 'Admin User',
    role: 'Administrator',
  };

  constructor(private router: Router) {}

  logout() {
    this.router.navigateByUrl('/company/login');
  }
}
