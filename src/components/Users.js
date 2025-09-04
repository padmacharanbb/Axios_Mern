import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';


function Users() {
  // create a State
  const [users, setUsers] = useState([]);

  // To Add New Data
  const [newName, SetNewName] = useState("");
  const [newEmail, SetNewEmail] = useState("");
  const [newWebsite, SetNewWebsite] = useState("");

  //TO edit
  const [editingId, setEditingId] = useState(null);

  // create UseEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
  }, []);

  function Adduser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if (name && email && website) {
      fetch('https://jsonplaceholder.typicode.com/users',
        {
          method: "POST",
          body: JSON.stringify({
            name,
            email,
            website,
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
          SetNewEmail('');
          SetNewWebsite('');
        })
    }
  }

  //to fill form values of edit ID
  function startEdit(user) {
    setEditingId(user.id);
    SetNewName(user.name || "");
    SetNewEmail(user.email || "");
    SetNewWebsite(user.website || "");
  }

  //update (PUT)
  function updateuser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if (!editingId || !name || !email || !website)
      return;

    fetch(`https://jsonplaceholder.typicode.com/users/${editingId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify({ name, email, website })
      }
    )
      .then((response) => response.json())
      .then((updated) => {
        setUsers((Prev) =>
          Prev.map((u) =>
            u.id === editingId
              ? { ...u, name, email, website }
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
    SetNewEmail('');
    SetNewWebsite('');
  }


  //delete function
  function deleteUser(id){
    if(!window.confirm("Do You Want To Delete?"))return;
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{method:"DELETE"})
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
          <th>Email ID</th>
          <th>Website</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {users.map((p) =>
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.email}</td>
            <td>{p.website}</td>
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
          <td><input type='email' placeholder='Enter Your mail ID' value={newEmail} onChange={(e) =>
            SetNewEmail(e.target.value)} /></td>
          <td><input type='text' placeholder='Enter website' value={newWebsite} onChange={(e) =>
            SetNewWebsite(e.target.value)} /></td>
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

export default Users;
