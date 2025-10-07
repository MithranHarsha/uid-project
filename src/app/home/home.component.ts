import { Component } from '@angular/core';
import { HeroComponent } from '../components/hero/hero.component';
import { HeaderComponent } from '../components/body/header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    HeaderComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}