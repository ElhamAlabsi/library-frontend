import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService, Book, Category, CreateBook, UpdateBook } from '../../../services/booksService/book.service';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})
export class BookComponent implements OnInit {

  books: Book[] = [];
  categories: Category[] = [];

  bookForm = {
    title: '',
    author: '',
    year: new Date().getFullYear(),
    selectedCategoryIds: [] as number[]
  };

  editBookId: number | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(private bookService: BookService) { }

  ngOnInit() {
    console.log('Component initialized, loading data...');
    this.loadCategories();
    this.loadBooks();
  }

  loadBooks() {
    this.isLoading = true;
    console.log('Attempting to load books from:', this.bookService);
    this.bookService.getBooks().subscribe({
      next: (data) => {
        console.log('Books loaded successfully:', data);
        this.books = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading books - Full error:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        this.errorMessage = `Error loading books: ${error.status} - ${error.message}`;
        this.isLoading = false;
      }
    });
  }

  loadCategories() {
    console.log('Loading categories...');
    this.bookService.getCategories().subscribe({
      next: (data) => {
        console.log('Categories loaded successfully:', data);
        this.categories = data;
      },
      error: (error) => {
        console.error('Error loading categories - Full error:', error);
        this.errorMessage = `Error loading categories: ${error.message}`;
      }
    });
  }

  addBook() {
    if (!this.validateForm()) return;

    const newBook: CreateBook = {
      title: this.bookForm.title,
      author: this.bookForm.author,
      year: this.bookForm.year,
      categoryIds: this.bookForm.selectedCategoryIds
    };

    console.log('Attempting to add book:', newBook);

    this.bookService.addBook(newBook).subscribe({
      next: (response) => {
        console.log('Book added successfully:', response);
        this.resetForm();
        this.loadBooks();
      },
      error: (error) => {
        console.error('Error adding book - Full error:', error);
        console.error('Error status:', error.status);
        console.error('Error body:', error.error);
        this.errorMessage = `Error adding book: ${error.status} - ${error.message}`;
      }
    });
  }

  editBook(book: Book) {
    this.editBookId = book.id;
    this.bookForm = {
      title: book.title,
      author: book.author,
      year: book.year,
      selectedCategoryIds: book.categories.map(c => c.id)
    };
  }

  updateBook() {
    if (!this.editBookId || !this.validateForm()) return;

    const updateBook: UpdateBook = {
      title: this.bookForm.title,
      author: this.bookForm.author,
      year: this.bookForm.year,
      categoryIds: this.bookForm.selectedCategoryIds
    };

    this.bookService.updateBook(this.editBookId, updateBook).subscribe({
      next: (response) => {
        console.log('Book updated successfully');
        this.resetForm();
        this.loadBooks();
      },
      error: (error) => {
        console.error('Error updating book:', error);
        this.errorMessage = 'Error updating book';
      }
    });
  }

  deleteBook(id: number) {
    if (!confirm('Are you sure you want to delete this book?')) return;

    this.bookService.deleteBook(id).subscribe({
      next: () => {
        console.log('Book deleted successfully');
        this.loadBooks();
      },
      error: (error) => {
        console.error('Error deleting book:', error);
        this.errorMessage = 'Error deleting book';
      }
    });
  }

  toggleCategory(categoryId: number) {
    const index = this.bookForm.selectedCategoryIds.indexOf(categoryId);
    if (index > -1) {
      this.bookForm.selectedCategoryIds.splice(index, 1);
    } else {
      this.bookForm.selectedCategoryIds.push(categoryId);
    }
  }

  isCategorySelected(categoryId: number): boolean {
    return this.bookForm.selectedCategoryIds.includes(categoryId);
  }

  validateForm(): boolean {
    if (!this.bookForm.title.trim() || !this.bookForm.author.trim()) {
      this.errorMessage = 'Title and Author are required';
      return false;
    }
    if (this.bookForm.year < 1000 || this.bookForm.year > new Date().getFullYear() + 10) {
      this.errorMessage = 'Please enter a valid year';
      return false;
    }
    this.errorMessage = '';
    return true;
  }

  resetForm() {
    this.bookForm = {
      title: '',
      author: '',
      year: new Date().getFullYear(),
      selectedCategoryIds: []
    };
    this.editBookId = null;
    this.errorMessage = '';
  }

  cancelEdit() {
    this.resetForm();
  }

  trackByBookId(index: number, book: Book): number {
    return book.id;
  }
}