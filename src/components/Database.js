import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';


function Database() {
  // create a State
  const [users, setUsers] = useState([]);

  // To Add New Data
  const [newName, SetNewName] = useState("");
  const [newage, SetNewAge] = useState("");
  const [newcity, SetNewCity] = useState("");

  //TO edit
  const [editingId, setEditingId] = useState(null);

  // create UseEffect
  useEffect(() => {
    fetch('http://localhost:3001/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
  }, []);

  function Adduser() {
    const name = newName.trim();
    const age = newage.trim();
    const city = newcity.trim();

    if (name && age && city) {
      fetch('http://localhost:3001/users',
        {
          method: "POST",
          body: JSON.stringify({
            name,
            age,
            city,
          }),
          headers: {
            "Content-Type": "application/json; charset=utf-8"
          }
        }
      )
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, data])
          alert("Added successfully");
          SetNewName('');
          SetNewAge('');
          SetNewCity('');
        })
    }
  }

  //to fill form values of edit ID
  function startEdit(user) {
    setEditingId(user.id);
    SetNewName(user.name || "");
    SetNewAge(user.age || "");
    SetNewCity(user.city || "");
  }

  //update (PUT)
  function updateuser() {
    const name = newName.trim();
    const age = newage.trim();
    const city = newcity.trim();

    if (!editingId || !name || !age || !city)
      return;

    fetch(`http://localhost:3001/users/${editingId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify({ name, age, city })
      }
    )
      .then((response) => response.json())
      .then((updated) => {
        setUsers((Prev) =>
          Prev.map((u) =>
            u.id === editingId
              ? { ...u, name,age, city}
              : u
          )
        );
        alert("User Updated Successfully");
        cancelEdit();
      })
      .catch(() => alert("Update failed"));
  }

  //cancel edit mode
  function cancelEdit() {
    setEditingId(null);
    SetNewName('');
    SetNewAge('');
    SetNewCity('');
  }


  //delete function
  function deleteUser(id){
    if(!window.confirm("Do You Want To Delete?"))return;
    fetch(`http://localhost:3001/users/${id}`,{method:"DELETE"})
    .then(()=>{
      setUsers((Prev)=> Prev.filter((u)=>u.id!==id));
      alert("User Details Deleted Successfully")
    }).catch(()=>alert("User Delete Failed!"))

  }

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>City</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {users.map((p) =>
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.age}</td>
            <td>{p.city}</td>
            <td>
              <Button variant='secondary' onClick={() => startEdit(p)}>Edit</Button>
              <Button variant='danger' onClick={()=> deleteUser(p.id)}>Delete</Button>
            </td>
          </tr>
        )}
      </tbody>
      <tfoot>
        <tr>
          <td></td>
          <td><input type='text' placeholder='Enter Your Name' value={newName} onChange={(e) =>
            SetNewName(e.target.value)} /></td>
          <td><input type='text' placeholder='Enter Your Age' value={newage} onChange={(e) =>
            SetNewAge(e.target.value)} /></td>
          <td><input type='text' placeholder='Enter Your City' value={newcity} onChange={(e) =>
            SetNewCity(e.target.value)} /></td>
          <td>{
            editingId ? (
              <>
                <Button variant='primary' onClick={updateuser}>Update user</Button>
                <Button variant='danger' onClick={cancelEdit}>Cancel</Button>
              </>
            ) : (
              <Button variant='success' onClick={Adduser}>Add User</Button>
            )
          }</td>
        </tr>
      </tfoot>
    </table>
  );
}

export default Database;
