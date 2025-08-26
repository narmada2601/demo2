import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  showList: boolean = false; // controls ngIf block visibility
  
  items: string[] = ['chairs', 'sofas', 'fans']; // array used by ngFor
  selectedColor: string = 'red'; // used by ngSwitch

  currentStep: number =0;
  age: number = 0;

  car = {
    ownerName: '',
    ownerEmail: '',
   brand: '',
    model: '',
    year: null ,
  };

  submitRegistration() {
    alert('Registration submitted for ' + this.car.ownerName);
  }
}




