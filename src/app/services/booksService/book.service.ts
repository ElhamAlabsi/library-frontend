import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Category {
  id: number;
  name: string;
}
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  categoryIds: number[];
  categories: Category[];
}

export interface CreateBook {
  title: string;
  author: string;
  year: number;
  categoryIds: number[];
}

export interface UpdateBook {
  title: string;
  author: string;
  year: number;
  categoryIds: number[];
}

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private apiUrl = 'http://localhost:5157/api/Books';
  private categoryUrl = 'http://localhost:5157/api/Categories';

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse) {
    console.error('HTTP Error occurred:', error);
    let errorMessage = 'Unknown error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      if (error.error) {
        console.error('Error body:', error.error);
      }
    }

    return throwError(() => new Error(errorMessage));
  }

  getBooks(): Observable<Book[]> {
    console.log('Making GET request to:', this.apiUrl);
    return this.http.get<Book[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  getBook(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  addBook(book: CreateBook): Observable<Book> {
    console.log('Making POST request to:', this.apiUrl, 'with data:', book);
    return this.http.post<Book>(this.apiUrl, book, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  updateBook(id: number, book: UpdateBook): Observable<any> {
    console.log('Making PUT request to:', `${this.apiUrl}/${id}`, 'with data:', book);
    return this.http.put(`${this.apiUrl}/${id}`, book, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  deleteBook(id: number): Observable<void> {
    console.log('Making DELETE request to:', `${this.apiUrl}/${id}`);
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  getCategories(): Observable<Category[]> {
    console.log('Making GET request to:', this.categoryUrl);
    return this.http.get<Category[]>(this.categoryUrl)
      .pipe(catchError(this.handleError));
  }
}