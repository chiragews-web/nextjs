import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders home page", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  // adjust this to match text actually on your HomePage
  const homeText = screen.getByText(/home/i);
  expect(homeText).toBeInTheDocument();
});
