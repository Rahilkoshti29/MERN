import React from 'react'
import { useNavigate } from 'react-router'

const MyRows = ({book,onDelete}) => {
    const navigate = useNavigate()
  return (
    <tr>
        <td>{book.bookID}</td>
        <td>{book.bookName}</td>
        <td>{book.bookAuthor}</td>
        <td>{book.bookPrice}</td>
        <td>{book.bookType}</td>
        <td>
            <button className="btn btn-danger" onClick={() => onDelete(book._id)}>Delete</button>
        </td>
        <td>
            <button className="btn btn-warning"
            onClick={() => navigate("/edit/"+book._id)}>Update</button>
        </td>
    </tr>
  )
}

export default MyRows
