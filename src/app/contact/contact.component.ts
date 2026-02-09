import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit {
  form = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  submitted = false;

  constructor() {}

  ngOnInit(): void {}

  submitForm(): void {
    if (this.form.name && this.form.email && this.form.message) {
      console.log('Form submitted:', this.form);
      this.submitted = true;
      setTimeout(() => {
        this.resetForm();
      }, 3000);
    }
  }

  resetForm(): void {
    this.form = {
      name: '',
      email: '',
      phone: '',
      message: ''
    };
    this.submitted = false;
  }
}
