import React, { useState } from 'react'
import MyRows from '../components/MyRows'
import { useEffect } from 'react'
import axios from "axios"

const ViewPage = () => {

    const [books,setBooks] = useState([])
    const [bookType, setbookType] = useState("All")
    const [sort, setSort] = useState("")

    useEffect(() => {
        axios.get("http://localhost:3000/books").
        then((res)=> setBooks(res.data)).
        catch((error)=> console.log(error))
    },[])

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3000/books/${id}`)
        .then(()=> setBooks(books.filter((book) => book._id !== id )))
        .catch((error) => console.log(error))
    }

    const filteredbooks = books.filter((book) =>
    bookType === "All" || book.bookType === bookType)

    const sortedPrice = [...filteredbooks].sort((a,b)=>
    sort === ""
    ? 0
    : sort === "Low to High"
    ? a.bookPrice - b.bookPrice
    : b.bookPrice - a.bookPrice    
    )

  return (
    <div>
      <h2>View Books</h2>
      <select onChange={(e) => setbookType(e.target.value)}>
        <option value="All">All Durations</option>
        <option value="Funny">Funny Books</option>
        <option value="Story">Story Books</option>
      </select>

      <br></br>
      <br></br>

      <select onChange={(e) => setSort(e.target.value)}>
            <option value="">Select Book Price</option>
            <option value="Low to High">Low to High</option>
            <option value="High to Low">High to Low</option>
        </select>
        
        <br></br>
        <br></br>
      <table className="table table-bordered">
        <thead>
            <tr>
                <th>BookID</th>
                <th>BookName</th>
                <th>BookAuthor</th>
                <th>BookPrice</th>
                <th>BookType</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {/* {books.length > 0 ? (
            books.map((book) => (
        <tr key={book._id}>
            <td>{book.bookID}</td>
            <td>{book.bookName}</td>
            <td>{book.bookAuthor}</td>
            <td>{book.bookPrice}</td>
            <td>{book.bookType}</td>
            <td>
                <button
                    onClick={() => handleDelete(book._id)}
                    className="btn btn-danger"
                >
                    Delete
                </button>
            </td>
                </tr>
            ))
        ) : (
            <tr>
                <td colSpan="5">No Record Found</td>
            </tr>
        )} */}
        {/* { books.length > 0 ? (
                    books.map((book)=> (
                        <MyRows
                        key = {book._id}
                        book = {book}
                        onDelete={handleDelete}
                    />
                    ))
                ): (<tr>
                        <td colSpan="6">No Record Found</td>
                    </tr>
            )} */}
            { sortedPrice.length > 0 ? (
                sortedPrice.map((book) => (
                    <MyRows key={book._id} book = {book} onDelete={handleDelete}/>
                ))
            ) : (<tr> <td>Not Found </td></tr>)

            }
        </tbody>
      </table>
    </div>
)
}

export default ViewPage
