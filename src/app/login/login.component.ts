import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TinderService } from '../services/tinder.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html'
})
export class LoginComponent {


    constructor(private service: TinderService) {

    }

    /*getFacebookToken() {
        this.service.getFacebookToken().subscribe(data => {
            console.log(data);
        })
    }*/

    facebookLogin() {
        this.service.facebookLogin("YOUR_FACEBOOK_TOKEN_HERE", "100000954286974").subscribe(data => {
            console.log(data);
        })
    }
}