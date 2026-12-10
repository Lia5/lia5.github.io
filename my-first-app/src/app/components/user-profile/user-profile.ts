import { Component } from '@angular/core';

@Component({
  selector: 'user-profile',
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  protected userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
  };
}