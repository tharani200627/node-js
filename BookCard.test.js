import { render, screen } from "@testing-library/react";
import BookCard from "../components/BookCard";

test("renders book title", () => {
  const book = { title: "Library Book", author: "John Doe" };
  render(<BookCard book={book} />);
  expect(screen.getByText("Library Book")).toBeInTheDocument();
});
