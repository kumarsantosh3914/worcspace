import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Worcspace shell", () => {
  render(<App />);
  expect(screen.getByText("Worcspace")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Knowledge Base/i })).toBeInTheDocument();
});
