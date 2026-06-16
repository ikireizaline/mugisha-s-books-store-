# Mugisha's Book Store API

A simple REST API to manage books for Mugisha's book store in Kigali, built with Express and MongoDB (via Mongoose).

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a `.env` file (copy `.env.example`) and set your MongoDB connection string:
   ```
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/mugisha_bookstore
   ```
   If you're using MongoDB Atlas instead of a local database, paste your Atlas connection string here.

3. Start the server:
   ```
   npm start
   ```
   You should see `Connected to MongoDB` and `Server running on http://localhost:3000` in the terminal.

## Book model

| Field  | Type   | Required |
|--------|--------|----------|
| title  | String | Yes |
| author | String | Yes |
| price  | Number | Yes |

## Endpoints

| Method | Route             | Description                  |
|--------|-------------------|-------------------------------|
| POST   | /api/books        | Add a new book |
| GET    | /api/books        | Get all books |
| GET    | /api/books/:id    | Get one book by ID |
| PUT    | /api/books/:id    | Update a book by ID |
| DELETE | /api/books/:id    | Delete a book by ID |

`GET /api/books/:id`, `PUT /api/books/:id`, and `DELETE /api/books/:id` all return a `404` with `{ "message": "Book not found" }` if no book matches the given ID.

## Example requests (curl)

Create a book:
```
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title": "Things Fall Apart", "author": "Chinua Achebe", "price": 8500}'
```

Get all books:
```
curl http://localhost:3000/api/books
```

Get one book:
```
curl http://localhost:3000/api/books/<id>
```

Update a book:
```
curl -X PUT http://localhost:3000/api/books/<id> \
  -H "Content-Type: application/json" \
  -d '{"price": 9000}'
```

Delete a book:
```
curl -X DELETE http://localhost:3000/api/books/<id>
```

You can also test these with Postman or Thunder Client by importing the same URLs/bodies.
