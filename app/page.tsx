import { readTerm } from "./settings";
import Link from "next/link";
import courses from "../courses.json";
export default function Home() {
  const term = readTerm();
  return (
    <>
      <section>
        <small>Computer Science · {term || "Term pending"}</small>
        <h1>
          Discover your next
          <br />
          course.
        </h1>
        <Link className="button" href="/courses">
          Explore all {courses.length} courses →
        </Link>
      </section>
      <h2>Course spotlight</h2>
      <div className="grid">
        {courses.slice(0, 3).map((c) => (
          <Link key={c.code} href={"/courses/" + c.code}>
            <small>
              {c.code} · {c.area}
            </small>
            <h3>{c.title} ↗</h3>
          </Link>
        ))}
      </div>
    </>
  );
}
