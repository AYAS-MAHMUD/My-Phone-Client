import React, { use, useState } from 'react';
import { Link } from 'react-router';


const Users = ({fethdata}) => {
    const data= use(fethdata)
    console.log(data)
    const [users,setUser] = useState(data)
    const handleAddUser=(e)=>{
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name,email)
        const newUser = {name,email}
        
        // save this user data to the database (via server)
        fetch('http://localhost:3000/users',{
            method : "POST",
            headers :{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        })
        .then(res=>res.json())
        .then(data=>{
            console.log("After saving user",data)
            if(data.insertedId){
                newUser._id = data.insertedId;
                const newUsers = [...users,newUser]
                setUser(newUsers)
                alert("users added successfully");
                e.target.reset()
            }
        })
    }
    //delete data from UI and database
    const handleDeleteUser = (id) => {
        const remainingUsers = users.filter(i => i._id !== id);
        setUser(remainingUsers);
        fetch(`http://localhost:3000/users/${id}`,{
            method : "DELETE"
        })
        .then(res=>res.json())
        .then(data =>{
            console.log("After deleting ",data);
            if(data.deletedCount){
                alert("Deleted Successfully")
            }
        })
    }
    return (
        <div>
            <form onSubmit={handleAddUser}>
                <input type="text" name="name" />
                <br />
                <input type="email" name='email' />
                <br />
                
                <button type='submit'>Submit</button>
            </form>
            {
                users.map(i=><div><h2>{i.name}</h2> 
                <Link to={`/users/${i._id}`}>Details</Link> 
                <Link to={`/update/${i._id}`}>Edit</Link> 
                <button onClick={() => handleDeleteUser(i._id)}>x</button></div>)
            }
        </div>
    );
};

export default Users;