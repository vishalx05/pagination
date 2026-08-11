
import { useEffect, useState } from 'react'
const App = () => {
  const [posts,setPosts]=useState([])
  const [pagination,setPagination]=useState(null)
  const [page,setPage]=useState(1)
  useEffect(()=>{
    fetch(`http://localhost:5500/api/v1/pagination/offset?limit=5&page=${page}`)
    .then((res)=>res.json())
    .then(({data,pagination})=>{
      setPosts(data)
      setPagination(pagination)
    })
  },[page])

  return (
    <div>
    <h1>Offset Pagination</h1>
    <h2>{page}</h2>
      <ul>
        {
          posts.map((p,idx)=>(
            <div key={idx}>
              <strong>{idx+1}.  {p.title}</strong>
              <p>{p.description}</p>

            </div>
          ))
        }

      </ul>
      {
        pagination && <div>
          <button onClick={()=>setPage((prev)=>prev-1)} disabled={!pagination.hasPrevPage}>Prev</button>
          {
            Array.from({length:pagination.totalPages},(_,i)=>i+1)
                 .map((num)=>(<button key={num} onClick={()=>setPage(num)}>{num}</button>))
          }
          <button onClick={()=>setPage((next)=>next+1)} disabled={!pagination.hasNextPage}>Next</button>

        </div>
      }
    </div>
  )
}

export default App
