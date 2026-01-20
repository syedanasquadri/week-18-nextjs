import axios from 'axios';

async function getblogs(){
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos/");
    return response.data;
}

export default async function blogs(){
    const blogs = await getblogs();
    return <div>
        {blogs.map((blog : ITodo) => <Todo title={blog.title} completed={blog.completed}/>)}
    </div>
}

interface ITodo {
    title : String;
    completed: boolean;
}

function Todo({title, completed} : ITodo){
    return <div>
        {title} {completed ? 'done' : 'not done!'}
    </div>
}