'use client'
import {useState} from 'react'

export default function Login() {
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')

  const login = async () => {
    try {
      const res = await fetch('http://localhost:3001/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email,password})
      })
      if(res.ok) {
        const data = await res.json()
        localStorage.setItem('token', data.accessToken)
        window.location.href = '/'
      } else {
        setError('Invalid credentials')
      }
    } catch {
      setError('Connection error')
    }
  }

  return (
    <div style={{padding:20,maxWidth:400,margin:'100px auto',textAlign:'center'}}>
      <h1>Login</h1>
      {error && <div style={{color:'red',marginBottom:10}}>{error}</div>}
      <div style={{marginBottom:15}}>
        <input 
          value={email} 
          onChange={e=>setEmail(e.target.value)} 
          placeholder="Email"
          style={{padding:10,width:'100%',marginBottom:10}}
        />
        <input 
          type="password" 
          value={password} 
          onChange={e=>setPassword(e.target.value)} 
          placeholder="Password"
          style={{padding:10,width:'100%'}}
        />
      </div>
      <button onClick={login} style={{padding:10,width:'100%',marginBottom:15,backgroundColor:'#007cba',color:'white',border:'none',borderRadius:5}}>
        Login
      </button>
      <div>
        Don't have an account? <a href="/register">Register</a>
      </div>
    </div>
  )
}