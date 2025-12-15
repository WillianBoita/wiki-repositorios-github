import React from 'react'

export default function Input({ setValue }) {
  return (
    <input className='input' type='text' onChange={(e) => setValue(e.target.value)}></input>
  )
}