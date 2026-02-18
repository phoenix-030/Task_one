import React from 'react'


const Pagination = ({ currentPage, totalPages, setCurrentPage }) => {
  return (
    <div style={{ marginTop: "10px" }}>
<button   onClick={() => setCurrentPage(currentPage - 1)}   className='btn btn-primary'  disabled={currentPage === 1}   >
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {currentPage} of {totalPages}
      </span>

      <button  
        onClick={() => setCurrentPage(currentPage + 1)} 
        className='btn btn-primary' 
        disabled={currentPage === totalPages}
      >
        Next
      </button>

      
  
    </div>
  )
}

export default Pagination