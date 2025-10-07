import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';  // ✅ bring router directives

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],   // ✅ import router module
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {}
