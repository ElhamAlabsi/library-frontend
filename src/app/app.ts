import { Component, signal } from '@angular/core';
import { RouterOutlet , RouterLink, RouterLinkActive} from '@angular/router';
import { BookComponent } from './components/books/book/book.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Library Management System');
}
