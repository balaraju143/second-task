import React from 'react'

const Child=({name,age,email,phone,city,qualification,experience})=>{
    return(
        <div>
        <h3>Name:{name}</h3>
        <h3>Age:{age}</h3>
        <h3>Email:{email}</h3>
        <h3>Phone:{phone}</h3>
        <h3>City:{city}</h3>
        <h3>Qualification:{qualification}</h3>
        <h3>Experience:{experience}</h3>
        </div>
    );
};
export default Child;