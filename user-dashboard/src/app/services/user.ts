import { Injectable } from '@angular/core';

export interface User {
  id: number;
  name: string;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users: User[] = [
    { id: 1, name: 'Ana', active: true },
    { id: 2, name: 'Carlos', active: false },
    { id: 3, name: 'Marina', active: true }
  ];

  getUsers(): User[] {
    return this.users;
  }
}