"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Selamat Datang di Student Management System</h2>
      <p>Kelola data siswa menggunakan fitur CRUD Next.js + Ant Design.</p>
      <Link href="/students">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#1677ff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Masuk ke Halaman CRUD
        </button>
      </Link>
    </div>
  );
}
