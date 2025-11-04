"use client";
import "../styles/globals.css";
import React from "react";

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <div className="app-shell">
          <header className="site-header">
            <h1>📘 Student Management System — CRUD</h1>
          </header>
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            Built with ❤️ using Next.js + Ant Design
          </footer>
        </div>
      </body>
    </html>
  );
}
