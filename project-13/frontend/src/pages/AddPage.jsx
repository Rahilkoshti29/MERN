import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import axios from "axios"

const emptyForm = {
    resId:"",
    resName:"",
    restype:"",
    resFood:"",
    resPrice:"",
}

const AddPage = () => {
    const [form,setForm] = useState(emptyForm)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm({...form,[e.target.name]:e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        axios.post("http://localhost:3000/restaurant",form)
        .then(()=> navigate("/view"))
        .catch((error) => console.log(error))
    }

  return (
    <div>
      <h2>Add Restaurant</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="resId" value={form.resId} placeholder="res Id" onChange={handleChange} className="form-control mb-2" required/>
        <input type="text" name="resName" value={form.resName} placeholder="res Name" onChange={handleChange} className="form-control mb-2" required/>
        <input type="text" name="restype" value={form.restype} placeholder="res type" onChange={handleChange} className="form-control mb-2" required/>
        <input type="text" name="resFood" value={form.resFood} placeholder="res Food" onChange={handleChange} className="form-control mb-2" required/>
        <input type="text" name="resPrice" value={form.resPrice} placeholder="res Price" onChange={handleChange} className="form-control mb-2" required/>
        <button type="submit" className="btn btn-primary">Add</button>
      </form>
    </div>
  )
}

export default AddPage
