import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { CoursesComponent } from './courses/courses';
import { AboutComponent } from './about/about';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // Default blank URL par Home khulega
  { path: 'home', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '/home' } // Galat URL daalne par fallback redirect
];
