# Finance Dashboard UI

## Overview

This project is a responsive finance dashboard built using React. It allows users to track financial activity, view transactions, analyze spending, and switch roles between Admin and Viewer.

## Features

* Dashboard with total balance, income, and expenses
* Transactions table with search and filter
* Analytics using Line Chart and Pie Chart
* Insights based on spending patterns
* Role-based UI (Admin / Viewer)
* Dark and Light mode toggle
* Responsive design

## Tech Stack

* React (Vite)
* Zustand (State Management)
* Tailwind CSS
* Recharts

## Installation

```bash
npm install
npm run dev
```

## Approach

* Used Zustand for global state (transactions, theme, role)
* Built reusable components for scalability
* Implemented clean UI with Tailwind CSS
* Focused on simplicity and usability

## Role-Based UI

* Viewer: Can only view data
* Admin: Can add/edit transactions (UI simulation)

## Insights

* Highest spending category
* Expense vs income percentage
* Monthly comparison

## Responsiveness

* Works across desktop and mobile devices

## Future Improvements

* Backend integration
* Authentication system
* Export data feature
* Advanced analytics
