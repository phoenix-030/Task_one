import React from 'react'

const SearchBar = ({ search, setSearch }) => {
  return (
    <input className='form-control'  type="text" placeholder="Search by name or email"value={search} onChange={(e) => setSearch(e.target.value)}
    />
  )
}

export default SearchBar