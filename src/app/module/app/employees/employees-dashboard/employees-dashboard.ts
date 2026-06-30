import { Component } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
  status: 'Active' | 'Inactive';
  startDate: string;
}

@Component({
  selector: 'app-employees-dashboard',
  standalone: false,
  templateUrl: './employees-dashboard.html',
  styleUrl: './employees-dashboard.scss',
})
export class EmployeesDashboard {
  searchQuery = '';
  selectedDepartment = '';
  selectedStatus = '';

  readonly departments = ['Engineering', 'HR', 'Sales', 'Marketing', 'Finance'];
  readonly statuses: Array<'Active' | 'Inactive'> = ['Active', 'Inactive'];

  employees: Employee[] = [
    { id: 1, name: 'Alice Brown',    email: 'alice.b@company.com',   department: 'Engineering', position: 'Senior Developer',  status: 'Active',   startDate: 'Jan 5, 2026'  },
    { id: 2, name: 'James Wilson',   email: 'james.w@company.com',   department: 'Engineering', position: 'Junior Developer',  status: 'Active',   startDate: 'Mar 1, 2026'  },
    { id: 3, name: 'Maria Garcia',   email: 'maria.g@company.com',   department: 'HR',          position: 'HR Manager',        status: 'Active',   startDate: 'Feb 14, 2026' },
    { id: 4, name: 'David Lee',      email: 'david.l@company.com',   department: 'Sales',       position: 'Sales Rep',         status: 'Inactive', startDate: 'Jan 20, 2026' },
    { id: 5, name: 'Sophie Turner',  email: 'sophie.t@company.com',  department: 'Marketing',   position: 'Marketing Lead',    status: 'Active',   startDate: 'Feb 28, 2026' },
    { id: 6, name: 'Chris Martin',   email: 'chris.m@company.com',   department: 'Finance',     position: 'Accountant',        status: 'Active',   startDate: 'Mar 10, 2026' },
    { id: 7, name: 'Olivia Parker',  email: 'olivia.p@company.com',  department: 'Sales',       position: 'Sales Manager',     status: 'Inactive', startDate: 'Jan 15, 2026' },
    { id: 8, name: 'Liam Johnson',   email: 'liam.j@company.com',    department: 'Engineering', position: 'DevOps Engineer',   status: 'Active',   startDate: 'Apr 3, 2026'  },
  ];

  get filteredEmployees(): Employee[] {
    const q = this.searchQuery.toLowerCase().trim();
    return this.employees.filter(e => {
      const matchSearch = !q || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q);
      const matchDept   = !this.selectedDepartment || e.department === this.selectedDepartment;
      const matchStatus = !this.selectedStatus     || e.status     === this.selectedStatus;
      return matchSearch && matchDept && matchStatus;
    });
  }

  get hasActiveFilters(): boolean {
    return !!(this.searchQuery || this.selectedDepartment || this.selectedStatus);
  }

  clearFilters() {
    this.searchQuery        = '';
    this.selectedDepartment = '';
    this.selectedStatus     = '';
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }
}
