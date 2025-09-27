import React, { useState, useEffect } from "react";
import api from "../services/api";
import BookCard from "./BookCard.test.js";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get(`/books?q=${search}`).then(res => setBooks(res.data));
  }, [search]);

  return (
    <div>
      <input
        className="form-control mb-3"
        type="text"
        placeholder="Search by title, author, ISBN..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="row">
        {books.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </div>
  );
}
