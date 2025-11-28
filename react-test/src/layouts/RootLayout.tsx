// src/layouts/RootLayout.tsx
import React from "react";
import { Outlet, Link } from "react-router-dom";

const RootLayout: React.FC = () => {
  return (
    <div>
      <nav>
        {/* Use the <Link> component for navigation */}
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/contact/123">Contact (ID: 123)</Link>
      </nav>
      <main>
        {/* The matching child route component (HomePage, AboutPage, etc.) will render here */}
        <Outlet />
      </main>
      <footer>Footer content</footer>
    </div>
  );
};

export default RootLayout;
