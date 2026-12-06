import React, { use, useEffect, useState } from 'react'

import MyRows from '../components/MyRows'
import axios from 'axios'

const ViewPage = () => {

    const [restaurants,setRestaurants] = useState([])

    useEffect(() => {
        axios.get("http://localhost:3000/restaurant/").
        then((res) => setRestaurants(res.data)).
        catch((error) => console.log(error))
    },[])

  return (
    <div>
      <h2>View Restaurants</h2>
      <table border="1" cellSpacing="10">
        <thead>
            <tr>
                <th>Restaurant Id</th>
                <th>Restaurant Name</th>
                <th>Restaurant Type</th>
                <th>Restaurant Food</th>
                <th>Restaurant Price</th>
            </tr>
        </thead>
        <tbody>
            {
                restaurants.length > 0 ? (restaurants.map((restaurant) =>
                (<MyRows key = {restaurant.id} restaurant={restaurant}/>))
            ):(
                <tr>
                    <td colSpan="6">No record found</td>
                </tr>
            )
            }
        </tbody>
      </table>
    </div>
  )
}

export default ViewPage
