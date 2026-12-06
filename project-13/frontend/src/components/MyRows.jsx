
import React from 'react'

const MyRows = ({restaurant}) => {
  return (
    
      <tr>
        <td>{restaurant.resId}</td>
        <td>{restaurant.resName}</td>
        <td>{restaurant.restype}</td>
        <td>{restaurant.resFood}</td>
        <td>{restaurant.resPrice}</td>
      </tr>
   
  )
}

export default MyRows
