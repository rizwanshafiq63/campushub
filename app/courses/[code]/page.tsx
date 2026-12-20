import {notFound} from "next/navigation";
import Link from "next/link";
import courses from "../../../courses.json";
export default async function Detail({params}:{params:Promise<{code:string}>}){
 const {code}=await params;
 const c=courses.find(item=>item.code===code);
 if(!c)notFound();
 return <><small>{c.code} · {c.area} · {c.credits} credits</small><h1>{c.title}</h1><p>{c.summary}</p><Link className="button" href="/courses">All courses</Link></>
}
