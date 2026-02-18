import { useEffect, useState } from 'react'
import "./styles/App.css"
import Table from './components/Table/Table.jsx'
import users from './data/users.js'
import dummyData from "./data/dummyData.json"
const App = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  
  //!userkulla useeffect
  // useEffect(() => { users().then((result) => {
  //     setData(result);
  //     setLoading(false);
  //   } , 2000);
  // }, []);


  //!dummy json filukana useEffect
  useEffect(() => {
    setTimeout(() => {
      setData(dummyData);
      setLoading(false);
    }, 1000);
  }, []);




  return (
    <div style={{ padding: "20px" }}>
      <h2>React Table with Sort, Filter & Pagination</h2>
      <Table data={data} loading={loading} />
    </div>
  )
}

export default App



































































//another way


// function DataTable({ data, loading }) {
// if (loading) {
//   return <p>Loading data...</p>;
// }
// if (filteredData.length === 0) {
//   return <p>No data found.</p>;
// }

// }