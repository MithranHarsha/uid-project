import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ClientsComponent } from './pages/clients/clients.component';
import { ContactComponent } from './pages/contact/contact.component';
import { FirmComponent } from './pages/firm/firm.component';
import { InternComponent } from './pages/intern/intern.component';
import { WorkComponent } from './pages/work/work.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'clients', component: ClientsComponent, title: 'Clients' },
  { path: 'contact', component: ContactComponent, title: 'Contact' },
  { path: 'firm', component: FirmComponent, title: 'Firm' },
  { path: 'intern', component: InternComponent, title: 'Intern' },
  { path: 'work', component: WorkComponent, title: 'Work' },
  { path: '**', redirectTo: '' } // This handles unknown routes
];