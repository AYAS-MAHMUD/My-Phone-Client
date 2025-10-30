import React from 'react';
import { useLoaderData } from 'react-router';

const UpdateUser = () => {
    const user = useLoaderData()
    console.log(user)
    const handleUpdateUser =(e)=>{
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        const updateUser = {name,email};
        fetch( `http://localhost:3000/users/${user._id}`,{
            method : 'PATCH',
            headers :{
                'content-type' : 'application/json'
            },
            body : JSON.stringify(updateUser)
        })
        .then(res=>res.json())
        .then(data=>{
            console.log("After updating data:",data)
            if(data.modifiedCount){
                alert("User updated successfully");
            }
        })
    }
    return (
        <div>
         <h3>UPDATE USER</h3>
         <form onSubmit={handleUpdateUser}>
            <input type="text" name='name' defaultValue={user.name} />
            <br />
            <input type="email" name='email' defaultValue={user.email} />
            <br />
            <input type="submit" value="Update value" />
         </form>
        </div>
    );
};

export default UpdateUser;



