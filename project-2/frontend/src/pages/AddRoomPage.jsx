import React, { useState } from 'react'
import { useOutletContext } from 'react-router'
import axios from 'axios'

const emptyForm = {
    roomType: "",
    pricePerNight: "",
    status: "Available"
}
const AddRoomPage = () => {
    const { rooms, setRooms } = useOutletContext()
    const [form, setForm] = useState(emptyForm)
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    //  const handleSubmit = (e) => {
    //  e.preventDefault()
    //  // API-LATER: send the form data to the backend (POST) instead of using local state
    //  const newRoom = {
    //  ...form,
    //  pricePerNight: Number(form.pricePerNight),
    //  _id: Date.now().toString()
    //  }
    //  setRooms([...rooms, newRoom])
    //  alert("Room added successfully")
    //  setForm(emptyForm)
    //  }
    const handleSubmit = (e) => {
        e.preventDefault()
        const newRoom = {
            ...form,
            pricePerNight: Number(form.pricePerNight)
        }
        axios.post("http://localhost:3000/rooms", newRoom)
            .then(() => {
                alert("Room added successfully")
                setForm(emptyForm)
            })
            .catch((error) => alert("Failed to add: " + error.message))
    }

    return (
        <div>
            <h2>Add Room</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="roomType" placeholder="Room Type"
                    value={form.roomType} onChange={handleChange}
                    className="form-control mb-2" required />
                <input type="number" name="pricePerNight" placeholder="Price Per Night" min="0"
                    value={form.pricePerNight} onChange={handleChange}
                    className="form-control mb-2" required />
                <select name="status" value={form.status} onChange={handleChange}
                    className="form-select mb-2" required>
                    <option value="">Select Status</option>
                    <option value="Available">Available</option>
                    <option value="Booked">Booked</option>
                </select>
                <button type="submit" className="btn btn-primary">Add Room</button>
            </form>
        </div>
    )
}
export default AddRoomPage