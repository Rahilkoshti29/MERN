import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import axios from "axios"

const bookForm = {
    bookID:"",
    bookName :"",
    bookAuthor:"",
    bookPrice:"",
    bookType:"",
    
}

const AddPage = () => {
    const [form,setForm] = useState(bookForm)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm({...form,[e.target.name] : e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const newBook = {...form,bookPrice:Number(form.bookPrice)}
        axios.post("http://localhost:3000/books",newBook).
        then(()=> navigate("/view")).
        catch((error)=> console.log(error))
    }

  return (
    <div>
      <h2>Add Page</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="bookID" placeholder="Book ID" onChange={handleChange}
        value={form.bookID} className="form-control mb-2" required/>
        <input type="text" name="bookName" placeholder="bookName" onChange={handleChange}
        value={form.bookName} className="form-control mb-2" required/>
        <input type="text" name="bookAuthor" placeholder="bookAuthor" onChange={handleChange}
        value={form.bookAuthor} className="form-control mb-2" required/>
        <input type="text" name="bookPrice" placeholder="bookPrice" onChange={handleChange}
        value={form.bookPrice} className="form-control mb-2" required/>
        <input type="text" name="bookType" placeholder="bookType" onChange={handleChange}
        value={form.bookType} className="form-control mb-2" required/>
        <button type="submit" className="btn btn-primary">Add Book</button>

      </form>
    </div>
  )
}

export default AddPage
