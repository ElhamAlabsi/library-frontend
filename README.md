# Library Frontend

An Angular application for managing **Books & Categories**, connected to the Library Backend API.



## Requirements

* Node.js (v18 or later)
* Angular CLI (v16 or later)


## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/USERNAME/library-frontend.git
   cd library-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Update the API URL in your service files (e.g., `book.service.ts`, `category.service.ts`) to match your backend:

   ```ts
   private apiUrl = 'http://localhost:5157/api/books';
   ```

4. Run the application:

   ```bash
   ng serve
   ```

   Open [http://localhost:4200](http://localhost:4200) in your browser.



## Features

* View all books with categories
* Add, edit, and delete books
* Add and delete categories
* Prevent deleting a category if it has associated books



## Tech Stack

* Angular 16+
* TypeScript
* Bootstrap / Tailwind (depending on your UI setup)
* HttpClient for API calls

---

## Notes

* Ensure the backend is running before using the frontend.
* API base URL can be configured in `environment.ts`.
