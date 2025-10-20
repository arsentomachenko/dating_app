import { Component, OnInit } from '@angular/core';
import { TinderService } from './services/tinder.service';
import { environment } from '../environments/environment';

const USER_TOKEN = environment.userToken;
const USER_ID = environment.userId;
const TINDER_AUTH_TOKEN = environment.tinderAuthToken; 
const X_AUTH = environment.xAuth;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})



export class AppComponent {
  title = 'app';

  constructor(private service: TinderService) { }

  ngOnInit(){
    
  }
  
}
