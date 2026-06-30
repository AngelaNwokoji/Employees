import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit, OnDestroy {
  @Output() toggleSidebar = new EventEmitter<void>();
  @ViewChild('profileWrapper') profileWrapper!: ElementRef;

  pageTitle = 'Dashboard';
  profileMenuOpen = false;

  private sub!: Subscription;

  private readonly titleMap: Record<string, string> = {
    '/app/home': 'Dashboard',
    '/app/employees': 'Manage Employees',
    '/app/users': 'Manage Users',
    '/app/profile': 'Profile',
  };

  constructor(private router: Router) {}

  ngOnInit() {
    this.resolveTitle(this.router.url);
    this.sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => {
        this.resolveTitle(e.urlAfterRedirects);
        this.profileMenuOpen = false;
      });
  }

  private resolveTitle(url: string) {
    const key = Object.keys(this.titleMap).find(k => url.startsWith(k));
    this.pageTitle = key ? this.titleMap[key] : 'Dashboard';
  }

  toggleProfile() {
    this.profileMenuOpen = !this.profileMenuOpen;
  }

  navigateTo(path: string) {
    this.profileMenuOpen = false;
    this.router.navigateByUrl(path);
  }

  logout() {
    this.profileMenuOpen = false;
    this.router.navigateByUrl('/company/login');
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.profileWrapper && !this.profileWrapper.nativeElement.contains(event.target as Node)) {
      this.profileMenuOpen = false;
    }
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
