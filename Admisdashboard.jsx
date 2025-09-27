import React, { useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const [form, setForm] = useState({
    title: "", author: "", isbn: "", category: "", totalCopies: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/books", form).then(() => alert("Book added!"));
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <input placeholder="Title" onChange={(e)=>setForm({...form,title:e.target.value})}/>
      <input placeholder="Author" onChange={(e)=>setForm({...form,author:e.target.value})}/>
      <input placeholder="ISBN" onChange={(e)=>setForm({...form,isbn:e.target.value})}/>
      <input placeholder="Category" onChange={(e)=>setForm({...form,category:e.target.value})}/>
      <input type="number" placeholder="Copies" onChange={(e)=>setForm({...form,totalCopies:e.target.value})}/>
      <button type="submit" className="btn btn-success mt-2">Add Book</button>
    </form>
  );
}
