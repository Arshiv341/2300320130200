# Stage 1

## API Design

GET /notifications

POST /notifications

GET /notifications/top

Supports:
- Pagination
- Filtering

---

# Stage 2

## Database Design

MongoDB Atlas

Collection:
notifications

Fields:

- type
- message
- timestamp

---

# Stage 3

## Query Optimization

Indexes can be applied on:

- type
- timestamp

Filtering and sorting become faster.

---

# Stage 4

## Load Reduction

Pagination reduces load.

Only limited notifications are fetched.

---

# Stage 5

## Notification Processing

Notifications are stored in MongoDB.

Frontend fetches data using REST APIs.

---

# Stage 6

## Priority Inbox

Priority Order:

Placement > Result > Event

Sorting logic implemented in:

GET /notifications/top

---

# Stage 7

## Frontend

React + Vite

Material UI

Pages:

- Dashboard
- Notifications

Features:

- Pagination
- Filtering
- Priority Notifications