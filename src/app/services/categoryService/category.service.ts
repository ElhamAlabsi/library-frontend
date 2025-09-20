import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Category {
  id: number;
  name: string;
}

export interface CreateCategory {
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private apiUrl = 'http://localhost:5157/api/Categories';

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
      if (error.error && typeof error.error === 'string') {
        errorMessage += `\nDetails: ${error.error}`;
      } else if (error.error && error.error.message) {
        errorMessage += `\nDetails: ${error.error.message}`;
      }
    }

    return throwError(() => new Error(errorMessage));
  }

  getCategories(): Observable<Category[]> {
    console.log('Making GET request to:', this.apiUrl);
    return this.http.get<Category[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  getCategory(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  addCategory(category: CreateCategory): Observable<Category> {
    console.log('Making POST request to:', this.apiUrl, 'with data:', category);
    return this.http.post<Category>(this.apiUrl, category, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  updateCategory(id: number, category: CreateCategory): Observable<any> {
    console.log('Making PUT request to:', `${this.apiUrl}/${id}`, 'with data:', category);
    return this.http.put(`${this.apiUrl}/${id}`, category, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  deleteCategory(id: number): Observable<void> {
    console.log('Making DELETE request to:', `${this.apiUrl}/${id}`);
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }
}