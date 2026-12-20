import Link from "next/link";
import "./globals.css";
export const metadata = {title:"CampusHub | University Course Catalogue"};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>
 <header><Link href="/" className="brand">CampusHub</Link>
 <nav><Link href="/">Home</Link><Link href="/courses">Courses</Link><Link href="/about">About</Link></nav></header>
 <main>{children}</main>
 <footer>Muhammad Rizwan Shafiq · SP24-BCS-069 <span>Study reference · BCS-6B</span></footer>
 </body></html>
}
