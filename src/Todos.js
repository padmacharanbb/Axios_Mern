import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

function Todos() {
  // create a State
  const [todos, setTodo] = useState([]);

  // create UseEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((response) => response.json())
      .then((data) => setTodo(data));
  }, []);

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>User ID</th>
          <th>ID</th>
          <th>Title</th>
          <th>Completed</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {todos.map((t) => (
          <tr key={t.id}>
            <td>{t.userId}</td>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td>{t.completed}</td>
            <td>
              <Button variant='primary' className='me-2'>Edit</Button>
              <Button variant='danger'>Delete</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Todos;
