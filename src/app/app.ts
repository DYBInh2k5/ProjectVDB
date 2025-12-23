import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home';
import { SidebarComponent } from './sidebar/sidebar';
import { HeaderComponent } from './header/header';
import { FooterComponent } from './footer/footer';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  SidebarComponent, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('ProjectVDB');
}
