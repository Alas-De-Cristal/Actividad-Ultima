import React, {useState, useEffect} from 'react';
import axios from 'axios';

export default function Products(){
  const [products,setProducts]=useState([]);
  const [form,setForm]=useState({name:'',category:'',quantity:0,price:0});

  useEffect(()=>{ axios.get('http://localhost:3001/api/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);

  const submit = e=>{ e.preventDefault(); axios.post('http://localhost:3001/api/products', form).then(r=>{ setProducts([...products, r.data]); setForm({name:'',category:'',quantity:0,price:0}); }).catch(()=>{}); };

  const del = id=>{ axios.delete('http://localhost:3001/api/products/'+id).then(()=> setProducts(products.filter(p=>p._id!==id))).catch(()=>{}); };

  return (<div style={{padding:20}}>
    <h2>Gestión de Productos</h2>
    <form onSubmit={submit} style={{marginBottom:12}}>
      <input name='name' placeholder='Nombre' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
      <input name='category' placeholder='Categoría' value={form.category} onChange={e=>setForm({...form,category:e.target.value})} />
      <input name='quantity' type='number' placeholder='Cantidad' value={form.quantity} onChange={e=>setForm({...form,quantity:parseInt(e.target.value||0)})} />
      <input name='price' type='number' placeholder='Precio' value={form.price} onChange={e=>setForm({...form,price:parseFloat(e.target.value||0)})} />
      <button>Guardar</button>
    </form>
    <table border='1' cellPadding='6'>
      <thead><tr><th>Nombre</th><th>Categoría</th><th>Cantidad</th><th>Precio</th><th>Acciones</th></tr></thead>
      <tbody>
        {products.map(p=>(<tr key={p._id}><td>{p.name}</td><td>{p.category}</td><td>{p.quantity}</td><td>{p.price}</td><td><button onClick={()=>del(p._id)}>Eliminar</button></td></tr>))}
      </tbody>
    </table>
  </div>);
}
