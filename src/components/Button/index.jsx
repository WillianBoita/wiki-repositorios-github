import React from 'react'

export default function Button({ onClick }) {


  return (
    <button className='button roboto-slab' type='submit' onClick={onClick}>Buscar</button>
  )
}