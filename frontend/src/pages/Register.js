import React,{useState} from "react";
import axios from "axios";

function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const registerUser = async () => {

    try{

      const res = await axios.post("http://localhost:5000/api/auth/register",{
        name,
        email,
        password
      });

      alert(res.data.message);

      window.location.href="/";

    }catch(err){

      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else {
        alert("Register Failed");
      }

    }

  };

  return(

    <div style={styles.container}>

      <h1 style={styles.mainHeading}>Inventory Management System</h1>

      <div style={styles.registerBox}>

        <h2 style={styles.heading}>Register</h2>

        <input
          style={styles.input}
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={registerUser}>
          Register
        </button>

        <p style={{marginTop:"15px"}}>
          Already have an account?  
          <a href="/"> Login</a>
        </p>

      </div>

    </div>

  );

}

const styles = {

  container:{
    height:"100vh",
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
    background:"#f5f5f5"
  },

  mainHeading:{
    marginBottom:"30px",
    fontSize:"32px",
    fontWeight:"bold"
  },

  registerBox:{
    background:"#fff",
    padding:"40px",
    width:"320px",
    borderRadius:"8px",
    boxShadow:"0px 0px 10px rgba(0,0,0,0.1)",
    textAlign:"center"
  },

  heading:{
    marginBottom:"20px"
  },

  input:{
    width:"100%",
    padding:"10px",
    marginBottom:"15px",
    border:"1px solid #ccc",
    borderRadius:"5px"
  },

  button:{
    width:"100%",
    padding:"10px",
    background:"rgb(17, 158, 64)",
    color:"#fff",
    border:"none",
    borderRadius:"5px",
    cursor:"pointer"
  }

};

export default Register;