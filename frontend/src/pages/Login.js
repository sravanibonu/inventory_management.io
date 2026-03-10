import React, { useState } from "react";
import axios from "axios";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const loginUser = async () => {

    try{

      const res = await axios.post("http://localhost:5000/api/auth/login",{
        email,
        password
      });

      alert(res.data.message);

      localStorage.setItem("user",JSON.stringify(res.data.user));

      window.location.href="/dashboard";

    }catch(err){
      alert("Login Failed");
    }

  };

  return (

    <div style={styles.container}>

      <h1 style={styles.mainHeading}>Inventory Management System</h1>

      <div style={styles.loginBox}>

        <h2 style={styles.heading}>Login</h2>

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

        <button style={styles.button} onClick={loginUser}>
          Login
        </button>

        <p style={{marginTop:"15px"}}>
          Don't have an account?  
          <a href="/register"> Register</a>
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

  loginBox:{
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
    background:"#28a745",
  
    color:"#fff",
    border:"none",
    borderRadius:"5px",
    cursor:"pointer"
  }

};

export default Login;