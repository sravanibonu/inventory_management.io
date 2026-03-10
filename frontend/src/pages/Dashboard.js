import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard(){

  const user = JSON.parse(localStorage.getItem("user"));

  const [products,setProducts] = useState([]);
  const [dashboard,setDashboard] = useState(null);

  const [name,setName] = useState("");
  const [sku,setSku] = useState("");
  const [quantity,setQuantity] = useState("");
  const [price,setPrice] = useState("");

  useEffect(()=>{

    if(!user){
      window.location.href="/";
    }

    loadData();

  },[user]);

  const loadData = async () => {

    try{

      const dash = await axios.get("http://localhost:5000/api/dashboard");
      setDashboard(dash.data);

      const prod = await axios.get("http://localhost:5000/api/products");
      setProducts(prod.data);

    }catch(error){
      console.error("Error loading data:", error);
    }

  };

  const addProduct = async () => {

    if(!name || !sku || !quantity || !price){
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/products",{
        name,
        sku,
        quantity: Number(quantity),
        sellingPrice: Number(price)
      });

      setName("");
      setSku("");
      setQuantity("");
      setPrice("");

      loadData();
    } catch(error) {
      console.error("Error adding product:", error);
      alert("Error adding product: " + (error.response?.data?.error || error.message));
    }

  };

  const deleteProduct = async(id)=>{

    if(!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      loadData();
    } catch(error) {
      console.error("Error deleting product:", error);
      alert("Error deleting product: " + (error.response?.data?.error || error.message));
    }

  };

  const logout = ()=>{
    localStorage.removeItem("user");
    window.location.href="/";
  };

  if(!dashboard){
    return <h2 style={{padding:"30px"}}>Loading Dashboard...</h2>;
  }

  return(

    <div style={styles.container}>

      {/* Navbar */}
      <div style={styles.navbar}>
        <h2>Inventory System</h2>

        <div>
          Welcome <b>{user?.name}</b>

          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div style={styles.cards}>

        <div style={styles.card}>
          <h3>Total Products</h3>
          <p>{dashboard.totalProducts}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Quantity</h3>
          <p>{dashboard.totalQuantity}</p>
        </div>

        <div style={styles.card}>
          <h3>Low Stock</h3>
          <p>{dashboard.lowStockItems.length}</p>
        </div>

      </div>

      {/* Add Product */}
      <div style={styles.addBox}>

        <h3>Add Product</h3>

        <input
        style={styles.input}
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        />

        <input
        style={styles.input}
        placeholder="SKU"
        value={sku}
        onChange={(e)=>setSku(e.target.value)}
        />

        <input
        style={styles.input}
        placeholder="Quantity"
        value={quantity}
        onChange={(e)=>setQuantity(e.target.value)}
        />

        <input
        style={styles.input}
        placeholder="Price"
        value={price}
        onChange={(e)=>setPrice(e.target.value)}
        />

        <button style={styles.addBtn} onClick={addProduct}>
          Add Product
        </button>

      </div>

      {/* Product Table */}
      <div style={styles.tableBox}>

        <h3>Products</h3>

        <table style={styles.table}>

          <thead>

            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>SKU</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Price</th>
              <th style={styles.th}>Action</th>
            </tr>

          </thead>

          <tbody>

            {products.map(p => (

              <tr key={p._id}>

                <td style={styles.td}>{p.name}</td>
                <td style={styles.td}>{p.sku}</td>
                <td style={styles.td}>{p.quantity}</td>
                <td style={styles.td}>{p.sellingPrice}</td>

                <td style={styles.td}>
                  <button
                  style={styles.deleteBtn}
                  onClick={()=>deleteProduct(p._id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

const styles={

container:{
  fontFamily:"Arial",
  background:"#f4f6f9",
  minHeight:"100vh"
},

navbar:{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  padding:"15px 40px",
  background:"#2c3e50",
  color:"#fff"
},

logoutBtn:{
  marginLeft:"15px",
  padding:"6px 12px",
  background:"red",
  color:"#fff",
  border:"none",
  borderRadius:"4px",
  cursor:"pointer"
},

cards:{
  display:"flex",
  gap:"20px",
  padding:"30px"
},

card:{
  background:"#fff",
  padding:"20px",
  borderRadius:"8px",
  width:"220px",
  boxShadow:"0 2px 5px rgba(0,0,0,0.1)",
  textAlign:"center"
},

addBox:{
  background:"#fff",
  padding:"20px",
  margin:"0 30px",
  borderRadius:"8px",
  display:"flex",
  gap:"10px",
  alignItems:"center",
  flexWrap:"wrap"
},

input:{
  padding:"8px",
  border:"1px solid #ccc",
  borderRadius:"4px"
},

addBtn:{
  padding:"8px 15px",
  background:"#27ae60",
  color:"#fff",
  border:"none",
  borderRadius:"4px",
  cursor:"pointer"
},

tableBox:{
  background:"#fff",
  margin:"30px",
  padding:"20px",
  borderRadius:"8px"
},

table:{
  width:"100%",
  borderCollapse:"collapse",
  marginTop:"10px"
},

th:{
  padding:"12px",
  background:"#ecf0f1",
  textAlign:"left",
  borderBottom:"2px solid #ddd"
},

td:{
  padding:"10px",
  borderBottom:"1px solid #ddd"
},

deleteBtn:{
  background:"red",
  color:"#fff",
  border:"none",
  padding:"6px 12px",
  borderRadius:"4px",
  cursor:"pointer"
}

};

export default Dashboard;