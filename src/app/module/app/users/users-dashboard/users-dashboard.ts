import { Component } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  joined: string;
}

@Component({
  selector: 'app-users-dashboard',
  standalone: false,
  templateUrl: './users-dashboard.html',
  styleUrl: './users-dashboard.scss',
})
export class UsersDashboard {
  searchQuery = '';
  selectedRole = '';
  selectedStatus = '';

  readonly roles = ['Admin', 'Manager', 'Employee'];
  readonly statuses: Array<'Active' | 'Inactive'> = ['Active', 'Inactive'];

  users: User[] = [
    { id: 1, name: 'John Smith',     email: 'john.smith@company.com',    role: 'Admin',    status: 'Active',   joined: 'Jan 12, 2026' },
    { id: 2, name: 'Sarah Johnson',  email: 'sarah.j@company.com',       role: 'Manager',  status: 'Active',   joined: 'Feb 3, 2026'  },
    { id: 3, name: 'Mike Davis',     email: 'mike.d@company.com',        role: 'Employee', status: 'Inactive', joined: 'Mar 15, 2026' },
    { id: 4, name: 'Emily Chen',     email: 'emily.c@company.com',       role: 'Manager',  status: 'Active',   joined: 'Jan 28, 2026' },
    { id: 5, name: 'Robert Wilson',  email: 'r.wilson@company.com',      role: 'Employee', status: 'Active',   joined: 'Apr 1, 2026'  },
    { id: 6, name: 'Lisa Thompson',  email: 'l.thompson@company.com',    role: 'Employee', status: 'Inactive', joined: 'Feb 20, 2026' },
    { id: 7, name: 'David Park',     email: 'd.park@company.com',        role: 'Manager',  status: 'Active',   joined: 'Mar 8, 2026'  },
    { id: 8, name: 'Ava Martinez',   email: 'ava.m@company.com',         role: 'Employee', status: 'Active',   joined: 'Jan 31, 2026' },
  ];

  get filteredUsers(): User[] {
    const q = this.searchQuery.toLowerCase().trim();
    return this.users.filter(u => {
      const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchRole   = !this.selectedRole   || u.role   === this.selectedRole;
      const matchStatus = !this.selectedStatus || u.status === this.selectedStatus;
      return matchSearch && matchRole && matchStatus;
    });
  }

  get hasActiveFilters(): boolean {
    return !!(this.searchQuery || this.selectedRole || this.selectedStatus);
  }

  clearFilters() {
    this.searchQuery   = '';
    this.selectedRole  = '';
    this.selectedStatus = '';
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }
}
