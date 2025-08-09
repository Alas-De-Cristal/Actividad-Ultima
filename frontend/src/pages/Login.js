import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await axios.post('http://localhost:3001/api/users/login',{email,password});
      // token present in res.data.token
      alert('Login correcto (token recibido)');
      nav('/dashboard');
    }catch(err){
      alert('Error de login: '+ (err.response?.data?.error || err.message));
    }
  };

  return (
    <div style={{display:'flex',height:'100vh',justifyContent:'center',alignItems:'center',background:'#f4f4f4'}}>
      <form onSubmit={submit} style={{background:'#fff',padding:20,borderRadius:8,width:320}}>
        <h2>Iniciar sesión</h2>
        <input placeholder='Correo' value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:8,marginBottom:8}}/>
        <input placeholder='Contraseña' value={password} onChange={e=>setPassword(e.target.value)} type='password' style={{width:'100%',padding:8,marginBottom:8}}/>
        <button style={{width:'100%',padding:10,background:'#2196F3',color:'#fff',border:0}}>Entrar</button>
      </form>
    </div>
  );
}
