import { Component } from '@angular/core';
import { HomeComponent } from '../home/home.component';
import { AboutUsComponent } from '../about-us/about-us.component';
import { ServicesComponent } from '../services/services.component';
import { ContactUsComponent } from '../contact-us/contact-us.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [HomeComponent, AboutUsComponent, ServicesComponent, ContactUsComponent],
  templateUrl: './landing.component.html'
})
export class LandingComponent {

}
