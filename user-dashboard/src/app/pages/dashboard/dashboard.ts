import { Component,OnInit, OnDestroy } from '@angular/core';
import { UserService, User } from '../../services/user';
import { UserListComponent } from '../../components/user-list/user-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [UserListComponent, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit, OnDestroy {
  title = 'Dashboard';
  users: User[] = [];
  showUsers = true;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    console.log('DashboardComponent initialized');
    this.users = this.userService.getUsers();
  }

  ngOnDestroy(): void {
      console.log('DashboardComponent destroyed');
  }

  toggleUsers(): void {
    this.showUsers = !this.showUsers;
  }
}
