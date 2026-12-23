import { Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsOfServiceComponent } from './terms-of-service/terms-of-service.component';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'about-us', component: LandingComponent },
    { path: 'contact-us', component: LandingComponent },
    { path: 'recruitment', component: LandingComponent },
    { path: 'services', component: LandingComponent },
    { path: 'privacy-policy', component: PrivacyPolicyComponent, title: 'Privacy Policy | Intellect ISolutions' },
    { path: 'terms-of-service', component: TermsOfServiceComponent, title: 'Terms of Service | Intellect ISolutions' },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
