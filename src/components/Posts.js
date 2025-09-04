import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

function Posts() {
  // create a State
  const [posts, setPosts] = useState([]);

  // create UseEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>User ID</th>
          <th>ID</th>
          <th>Title</th>
          <th>Body</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {posts.map((b) => (
          <tr key={b.id}>
            <td>{b.userId}</td>
            <td>{b.id}</td>
            <td>{b.title}</td>
            <td>{b.body}</td>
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

export default Posts;
