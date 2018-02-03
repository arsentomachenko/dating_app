import { Component, OnInit } from '@angular/core';
import { TinderService } from './services/tinder.service';
import { Profile } from './models/profile.model';


const USER_TOKEN = "YOUR_USER_TOKEN_HERE";
const USER_ID = "100000954286974";
const TINDER_AUTH_TOKEN = "YOUR_TINDER_AUTH_TOKEN_HERE"; 
const X_AUTH = "YOUR_X_AUTH_TOKEN_HERE";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})



export class AppComponent {
  title = 'app';

  profile: Profile;

  constructor(private service: TinderService) { }

  ngOnInit(){
    this.getTinderProfile();
  }

  getTinderProfile(){
    this.service.getProfile().subscribe(data => {
      console.log(data);
      this.profile = data;
    })
  }
  
}
