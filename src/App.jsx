import {useState} from 'react';
import './App.css';

function BlogCard({blog,onSelect}){
return <div className="card" onClick={()=>onSelect(blog)}><h3>{blog.title}</h3><p>{blog.author}</p></div>;
}

function BlogList({blogs,onSelect}){
return <>{blogs.map(blog=><BlogCard key={blog.id} blog={blog} onSelect={onSelect}/>)}</>;
}

function BlogDetail({blog,onBack}){
return <div><button onClick={onBack}>Back</button><h2>{blog.title}</h2><h4>{blog.author}</h4><p>{blog.content}</p></div>;
}

export default function App(){
const [blogs]=useState([
{id:1,title:'React Basics',author:'Amit',content:'Learn React step by step.'},
{id:2,title:'JavaScript',author:'Priya',content:'JavaScript tips.'},
{id:3,title:'CSS Grid',author:'Rahul',content:'Responsive layout.'}
]);
const [selected,setSelected]=useState(null);

return <div className="container">
{selected?<BlogDetail blog={selected} onBack={()=>setSelected(null)}/>:<BlogList blogs={blogs} onSelect={setSelected}/>}
</div>;
}
