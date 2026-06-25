# Course Management Dashboard

A clean Angular web application for managing courses in an educational platform.
The project allows users to view, search, filter, add, edit, delete, and view details of courses using a mock API.

---

## Project Overview

The Course Management Dashboard is built as a frontend technical task using Angular.
The main goal is to demonstrate clean component structure, Angular routing, reactive forms, service-based data handling, reusable components, and good UI organization.

---

## Technologies Used

* Angular
* TypeScript
* Angular Standalone Components
* Angular Routing
* Reactive Forms
* Angular Signals
* RxJS
* JSON Server Mock API
* Tailwind CSS

---

## Features Implemented

### Courses List

* Display all courses in a reusable table.
* Search courses by course name.
* Filter courses by status.
* Sort courses by sortable columns.
* Pagination with page size selection.
* View, edit, and delete actions.
* Loading state.
* Error state with retry action.
* Empty state when no courses are found.

### Add / Edit Course

* Add a new course.
* Edit an existing course.
* Reactive Forms implementation.
* Typed form controls.
* Validation messages under invalid fields.
* Required field validation.
* Minimum length validation for course name.
* Minimum value validation for duration and price.
* Maximum length validation for description.
* Loading state when editing.
* Error state with retry action.
* Toast notification after create/update.
* Unsaved changes guard before leaving the form.

### Course Details

* View full course information.
* Display course name, instructor, category, duration, price, status, description, and created date.
* Reusable status badge component.
* Edit course button.
* Back to courses button.
* Loading and error states.

### Delete Course

* Confirmation modal before deleting.
* Toast notification after successful delete.
* Handles delete failure with error toast.
* Prevents duplicate delete actions while deleting.

---

## Bonus Features Implemented

* Pagination.
* Sorting.
* Confirmation modal.
* Toast notifications.
* Lazy-loaded courses routes.
* Reusable table component.
* Route guard for unsaved changes.
* Loading skeleton/page loader.
* Error state component.
* Clean feature-based folder structure.
* No `any` usage in the application code.

---

## Folder Structure

```text
src/app
│
├── core
│   └── guards
│       └── unsaved-changes.guard.ts
│
├── shared
│   ├── components
│   │   ├── confirm-modal
│   │   ├── error-state
│   │   ├── empty-state
│   │   ├── page-loader
│   │   ├── reusable-table
│   │   └── toast
│   │
│   ├── models
│   │   ├── can-deactivate.model.ts
│   │   └── table.model.ts
│   │
│   └── service
│       └── toast.service.ts
│
└── features
    └── courses
        ├── components
        │   └── course-status-badge
        │
        ├── config
        │   ├── course-form.config.ts
        │   └── course-table.config.ts
        │
        ├── models
        │   ├── course.model.ts
        │   └── course-form.model.ts
        │
        ├── pages
        │   ├── course-list
        │   ├── course-form
        │   └── course-details
        │
        ├── services
        │   └── course.ts
        │
        └── courses.routes.ts
```

---

## Mock API

This project uses JSON Server as a mock API.

The mock data is stored in:

```text
db.json
```

The courses API endpoint is:

```text
http://localhost:3000/courses
```

Example course object:

```json
{
  "id": "1",
  "courseName": "Angular Fundamentals",
  "instructorName": "Ahmed Ali",
  "category": "Frontend",
  "duration": 20,
  "price": 1500,
  "status": "Active",
  "createdDate": "2026-06-01",
  "description": "Learn Angular fundamentals including components, services, routing, reactive forms, and HTTP integration."
}
```

---

## How to Run the Project

### 1. Install dependencies

```bash
npm install
```

### 2. Run the mock API

Open a terminal and run:

```bash
npm run mock-api
```

The mock API will run on:

```text
http://localhost:3000
```

### 3. Run the Angular application

Open another terminal and run:

```bash
npm start
```

The application will run on:

```text
http://localhost:4200
```

---

## Available Scripts

```bash
npm start
```

Runs the Angular development server.

```bash
npm run mock-api
```

Runs JSON Server using `db.json`.

---

## Main Routes

```text
/courses
```

Displays the courses list page.

```text
/courses/add
```

Displays the add course form.

```text
/courses/edit/:id
```

Displays the edit course form.

```text
/courses/:id
```

Displays the course details page.

---

## Validation Rules

The add/edit form follows these validation rules:

| Field           | Validation                       |
| --------------- | -------------------------------- |
| Course Name     | Required, minimum 3 characters   |
| Instructor Name | Required                         |
| Category        | Required                         |
| Duration        | Required, greater than 0         |
| Price           | Required, minimum 0              |
| Status          | Required                         |
| Description     | Optional, maximum 500 characters |

---

## Assumptions

* JSON Server is used as the mock backend.
* Course IDs are generated in the Angular service only for mock API purposes.
* In a real production application, the backend/database should generate the course ID.
* Search, filter, sorting, and pagination are handled on the frontend because this is a frontend-focused task.
* Prices are displayed in EGP.

---

## Notes

The project focuses on clean architecture, maintainability, reusable components, and correct Angular usage.
The implementation separates UI, configuration, models, routing, and service logic to keep the code scalable and easy to maintain.
