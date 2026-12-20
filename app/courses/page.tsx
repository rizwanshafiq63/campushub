import courses from "../../courses.json";
import Search from "../../components/Search";
export default function Courses(){
 return <><small>Computer Science</small><h1>Courses</h1><Search courses={courses}/></>
}
