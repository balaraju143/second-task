import React from "react"; 
import Child from "./Child";
const App=()=>{

const users=[
    {
     name:"Raju",
     age:26,
     email:"Raju@gamil.com",
     phone:"9618790454",
     city:"Hyderabad",
     qualification:"Bsc",
     experience:"1 Year"

    },

    {
     name:"Ramu",
     age:23,
     email:"Ramu@gamil.com",
     phone:"961879569",
     city:"chennai",
     qualification:"Bsc",
     experience:"3 Year"

    },


      {
     name:"vineetha",
     age:26,
     email:"Vineetha@gamil.com",
     phone:"9182320411",
     city:"Hyderabad",
     qualification:"Bsc",
     experience:"2 Year"

    },


    {
     name:"Bhagya",
     age:26,
     email:"Bhagya@gamil.com",
     phone:"961822380",
     city:"Hyderabad",
     qualification:"BTech",
     experience:"1 Year"

    },

      {
     name:"Kalyan",
     age:30,
     email:"Kalyan@gamil.com",
     phone:"9183090002",
     city:"Delhi",
     qualification:"Bcom",
     experience:"5 Year"

    },


];


  return(
    <div>
      <Child/>
      {users.map((user,index)=>(
      <Child key={index} 
      name={user.name}
      age={user.age}
      email={user.email}
      phone={user.phone}
      city={user.city}
      qualification={user.qualification}
      experience={user.experience}
      />
      ))}
    </div>
  );
};
export default App;