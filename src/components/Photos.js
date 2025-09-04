import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

function Photos() {
  // create a State
  const [photos, setPosts] = useState([]);

  // create UseEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos')
      .then((response) => response.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <table className='table' variant="dark">
      <thead>
        <tr>
          <th>album Id"</th>
          <th>ID</th>
          <th>Title</th>
          <th>url</th>
          <th>thumbnailUrl</th>
        </tr>
      </thead>

      <tbody>
        {photos.map((c) => (
          <tr key={c.id}>
            <td>{c.albumId}</td>
            <td>{c.id}</td>
            <td>{c.title}</td>
            <td>{c.url}</td>
             <td>{c.thumbnailUrl}</td>
            <td>
              <Button variant='primary' className='me-2'>Edit</Button>
              <Button variant='success'>Submit</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Photos;
