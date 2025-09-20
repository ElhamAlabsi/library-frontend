import { Routes } from '@angular/router';


import { BookComponent } from './components/books/book/book.component';
import { CategoryComponent } from './components/category/category';

  

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },  
  { path: 'books', component: BookComponent },
  { path: 'categories', component: CategoryComponent}

];




