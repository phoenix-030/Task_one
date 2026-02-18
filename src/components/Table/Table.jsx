import React, {useState} from 'react'
import SearchBar from '../SearchBar/SearchBar'
import Pagination from '../Pagination/Pagination'

const Table = ({ data, loading }) => {
   
   const [ search, setSearch] = useState(""); //--->serchbarku oru state
   const [sortOrder, setSortOrder] = useState("asc");//---> sortingku oru state

  
   const [currentPage, setCurrentPage] = useState(1); //pagingstate
   const itemsPerPage = 10; //ith orupagela evlo datavenum NAMABA SET PANDRATHU

   const extendedData = data 

   
//loading
   if (loading) {
    return <p>Loading data...</p>;
  }
  

  //!serarching filter   
                       //? varible.filter()
    const filteredData = extendedData.filter(  (user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||  
    user.email.toLowerCase().includes(search.toLowerCase())
);


  ///notfounded data
if (filteredData.length === 0) {
  return <p>No data found.</p>;
}
// ........................

//sortded
        const sortedData = filteredData.sort((a, b) => { 
  if (sortOrder === "asc") {
    return a.id - b.id;
  } else {
    return b.id - a.id;
  }
});



// paging
const totalPages = Math.ceil(sortedData.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const paginatedData = sortedData.slice(startIndex,  startIndex + itemsPerPage);



// it is for the sorting the content
   const handleSort = () => {
  setSortOrder(sortOrder === "desc" ? "asc" : "desc");
};

  return (
    <div>

      {/* searchbarrr */}
      <SearchBar search={search} setSearch={setSearch} />
      {/* searchbar close */}

      {/* tablee head*/}
      <table border="1" cellPadding="10" className='table  table-success table-striped'>
        <thead>
            <tr>
                <th>ID</th>
                <th onClick={handleSort} style={{ cursor: "pointer" }}>
                  Name {sortOrder === "asc" ? "👆" : "👇"}
                </th>
                <th>Email</th>
                <th>Age</th>
            </tr>
        </thead>
        
        {/* Table bodyddd */}
        <tbody>
          {paginatedData.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.age}</td>
              </tr>
          ))}
        </tbody>
        {/* table body close */}
      </table>

      <Pagination   currentPage=  {currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage}    />

    </div>
  )
}

export default Table
