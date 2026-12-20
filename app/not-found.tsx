import Link from "next/link";
export default function Missing(){
 return <><small>404</small><h1>Page not found</h1><Link href="/courses" className="button">Browse courses</Link></>
}
