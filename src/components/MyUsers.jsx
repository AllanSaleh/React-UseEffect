import { useState, useEffect } from "react"
const MyUsers = () => {

    const [users, setUsers] = useState([]);

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => setUsers(data));
    },[])

  return (
    <>
        <h1>MyUsers</h1>
        {users.map((user, idx) => (
            <p key={idx}>{user.name}</p>
        ))}
    </>
  )
}

export default MyUsers