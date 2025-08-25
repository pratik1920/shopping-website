import { Component,HostBinding } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  email = 'pratik20102002@gmail.com';  // ⭐ Added variable
  github = 'https://github.com/pratik1920';  // ⭐ Added variable
  linkedin = 'https://www.linkedin.com/in/pratik-kumar-singh-885637235/';  // ⭐ Added variable
  // ⭐ ADDED: Track current theme
  isDarkMode = false;

  // ⭐ ADDED: Automatically apply class to root of this component
  @HostBinding('class.dark-theme') get darkTheme() {
    return this.isDarkMode;
  }

  @HostBinding('class.light-theme') get lightTheme() {
    return !this.isDarkMode;
  }

  // ⭐ ADDED: Listen to theme changes globally
  constructor() {
    const savedTheme = localStorage.getItem('isDarkMode');
    this.isDarkMode = savedTheme === 'true';
  }
}
