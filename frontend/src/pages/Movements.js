import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Movements(){
  const [movements,setMovements]=useState([]);
  useEffect(()=>{ axios.get('http://localhost:3001/api/movements').then(r=>setMovements(r.data)).catch(()=>{}); },[]);
  return (<div style={{padding:20}}><h2>Historial de Movimientos</h2>
    {movements.length===0? <p>No hay movimientos</p> :
      <table border='1' cellPadding='6'><thead><tr><th>Producto</th><th>Cantidad</th><th>Tipo</th><th>Fecha</th></tr></thead>
        <tbody>{movements.map(m=>(<tr key={m._id}><td>{m.product}</td><td>{m.quantity}</td><td>{m.type}</td><td>{new Date(m.date).toLocaleString()}</td></tr>))}</tbody></table>}
  </div>);
}
