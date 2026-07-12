# StaffFlow -  CodroidHub Employee Management System

StaffFlow is a professional and responsive Employee Management System designed for tracking, managing, and registering employee records. This client-side web application operates as a full-featured admin dashboard, providing analytics, search capabilities, filters, sorting controls, pagination, and data export/import interfaces.

## Technologies Used

* HTML5 (Semantic Structure)
* CSS3 (Vanilla design variables, Flexbox, Grid Layouts, and responsive media queries)
* JavaScript (ES6+ features, state management, validations, and Local Storage integration)

## Core Features

* **Light/Dark Mode Toggler**: Switch themes dynamically with local storage persistence.
* **Dashboard Analytics**: Shows total employee count, average salary, and department variety in real-time.
* **Registration Form**: Validates inputs (full name, email, department, position, salary) and provides immediate inline error styling.
* **Inline Editing**: Modifies record details by transforming the registration form into an edit console.
* **Delete Security**: Includes confirmation prompts before removing items from the directory database.
* **Search & Filters**: Instantly filters by search terms (id, name, email, position) or selects specifically by department.
* **Advanced Sort**: Rearranges records by name (A-Z, Z-A) or salary amount (high-to-low, low-to-high).
* **Data Integration**: Exports database directories as CSV or JSON formats, and imports database profiles directly via JSON file uploads.
* **Mobile-Responsive Table**: Shifts data from standard horizontal multi-column grids on desktop to structured card blocks on mobile viewports.

## Folder Structure

```text
Employee-Management-System/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── images/
│
└── data/
```

## Installation & Setup Instructions

1. Clone or download this project repository.
2. Navigate to the root directory `Employee-Management-System/`.
3. Open `index.html` in any web browser to run the application immediately. No web server or external installation is required.

## Future Improvements

* Shift scheduling and tracking calendars.
* Graphical analytics charts for department distribution and salary curves.
* User roles and authentication options.
