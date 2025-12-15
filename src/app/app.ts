import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  profileform = new FormGroup({
    name: new FormControl('nishit'),
    email: new FormControl('3458267'),
    password: new FormControl('nishit@gmail.com')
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

  selvalue(){
    this.profileform.setValue({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'securepassword'
    });
  }
}
