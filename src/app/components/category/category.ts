import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/categoryService/category.service';

export interface Category {
  id: number;
  name: string;
}

export interface CreateCategory {
  name: string;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.html',
  styleUrls: ['./category.css']
})
export class CategoryComponent implements OnInit {

  categories: Category[] = [];

  categoryForm = {
    name: ''
  };

  editCategoryId: number | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(private categoryService: CategoryService) { }

  ngOnInit() {
    console.log('Category component initialized, loading categories...');
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading = true;
    console.log('Loading categories from service...');
    this.categoryService.getCategories().subscribe({
      next: (data) => {
        console.log('Categories loaded successfully:', data);
        this.categories = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.errorMessage = `Error loading categories: ${error.message}`;
        this.isLoading = false;
      }
    });
  }

  addCategory() {
    if (!this.validateForm()) return;

    const newCategory: CreateCategory = {
      name: this.categoryForm.name.trim()
    };

    console.log('Adding new category:', newCategory);

    this.categoryService.addCategory(newCategory).subscribe({
      next: (response) => {
        console.log('Category added successfully:', response);
        this.resetForm();
        this.loadCategories();
      },
      error: (error) => {
        console.error('Error adding category:', error);
        this.errorMessage = `Error adding category: ${error.message}`;
      }
    });
  }

  editCategory(category: Category) {
    this.editCategoryId = category.id;
    this.categoryForm = {
      name: category.name
    };
  }

  updateCategory() {
    if (!this.editCategoryId || !this.validateForm()) return;

    const updateCategory: CreateCategory = {
      name: this.categoryForm.name.trim()
    };

    console.log('Updating category:', this.editCategoryId, updateCategory);

    this.categoryService.updateCategory(this.editCategoryId, updateCategory).subscribe({
      next: (response) => {
        console.log('Category updated successfully');
        this.resetForm();
        this.loadCategories();
      },
      error: (error) => {
        console.error('Error updating category:', error);
        this.errorMessage = `Error updating category: ${error.message}`;
      }
    });
  }

  deleteCategory(id: number) {
    if (!confirm('Are you sure you want to delete this category?')) return;

    console.log('Deleting category:', id);

    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        console.log('Category deleted successfully');
        this.loadCategories();
      },
      error: (error) => {
        console.error('Error deleting category:', error);
        this.errorMessage = `Error deleting category: ${error.message}`;
      }
    });
  }

  validateForm(): boolean {
    if (!this.categoryForm.name.trim()) {
      this.errorMessage = 'Category name is required';
      return false;
    }

    if (this.categoryForm.name.trim().length < 2) {
      this.errorMessage = 'Category name must be at least 2 characters long';
      return false;
    }

    this.errorMessage = '';
    return true;
  }

  resetForm() {
    this.categoryForm = {
      name: ''
    };
    this.editCategoryId = null;
    this.errorMessage = '';
  }

  cancelEdit() {
    this.resetForm();
  }

  trackByCategoryId(index: number, category: Category): number {
    return category.id;
  }
}