import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  profileform = new FormGroup({
    name: new FormControl('',[Validators.required, Validators.minLength(4)]),
    password: new FormControl('',[Validators.required, Validators.minLength(6)]),
    email: new FormControl('',[Validators.required, Validators.email, Validators.maxLength(30)])
  });

  x="";
  y="";
  z="";

  onSubmit() {
    this.x=this.profileform.value.name || "";
    this.y=this.profileform.value.email || "";
    this.z=this.profileform.value.password || "";
    console.log(this.profileform.value);
  }

  get name() {
    return this.profileform.get('name');
  }
  get email() {
    return this.profileform.get('email');
  }
  get password() {
    return this.profileform.get('password');
  }
}
