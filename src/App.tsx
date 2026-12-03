import { useState ,useEffect} from "react"


function App()
{
  const[count, setCount] = useState(0);
  const[username,setusername] = useState("");
  const[show,setshow] = useState(false);
   const [users, setUsers] = useState([
    "John",
    "David",
    "Smith"
  ]);

  const addUser = () => {
    setUsers([...users, "Robert"]);
  };


   const [counts, setCounts] = useState(0);

   useEffect(() => {
    const timer = setInterval(() => {
      setCounts((prev) => prev + 1);
    }, 10000);

    return () => {
      clearInterval(timer);
    };
  }, []);


  return (
    <div>
   <div>
    <h1> Counter : {count}</h1>
   <button onClick={()=> setCount(count+1)}>
      Increase
   </button>
    <button onClick={()=> setCount(count -1)}>
      Decrease
    </button>
 <button onClick={()=> setCount(0)}>
  Reset
 </button>
   </div> 
   

<div>

 <h1> usename : {username}</h1>
<input type="text" 
       placeholder="enter name "
       value={username}
       onChange={(e)=> setusername(e.target.value)} />


   <section>

    <input type={show ?"text" :"password"} placeholder="Enter Password" />
    <button onClick={()=> setshow(!show)} >
      {show ? "Hide Password" : "Show password"}
    </button>

   </section>


 <div>
      <h2>User List</h2>

      {users.map((user, index) => (
        <p key={index}>{user}</p>
      ))}

      <button onClick={addUser}>
        Add User
      </button>
    </div>




</div>



<h1>Timer: {counts}</h1>;



  </div>
  
  
  );
}

export default App