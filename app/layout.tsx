import { connection } from "next/server";
import Link from "next/link";
import "./globals.css";
export const metadata = { title: "CampusHub | University Course Catalogue" };
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="brand">
            CampusHub
          </Link>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          Muhammad Rizwan Shafiq · SP24-BCS-069{" "}
          <span>Study reference · BCS-6B</span>
        </footer>
      </body>
    </html>
  );
}
