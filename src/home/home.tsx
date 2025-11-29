import axios from "axios"
import { useState, useEffect } from "react"

import { useNavigate } from "react-router-dom"



export default function Home() {

  const [data, setData] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

   function handleDelete(id: number){
    const confirm = window.confirm("Sérião?")
    if(!confirm) return
    
      axios.delete('http://localhost:3000/users/' + id)
      .then(res => {
        setData(data.filter(user => user.id !== id))
        
      })
      .catch(err => console.log(err))

   
  }

  const filteredUsers = data.filter((user) => 
    user.name.toLowerCase().includes(search.toLowerCase())
    || user.work.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    axios.get('http://localhost:3000/users')
    .then(res => setData(res.data))
    .catch(err => console.log(err))
  }, [])
  
  return (
    <div className="m-2 p-4 flex flex-col justify-center">
      <button className="bg-black text-white shadow rounded-lg m-3 w-30 p-2 hover:bg-gray-900 transition duration-400" onClick={(e) => navigate("/insert")}>Add +</button>
      <input className="rounded m-2 shadow-lg border p-1" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)}></input>
      <table className="bg-zinc-400 text-center shadow-lg rounded-lg">
        <thead className="bg-gray-800 text-white shadow-lg border">
          <tr>

            <th>Nome</th>
            <th>Profissão</th>
            <th>Actions</th>
          </tr>
            
        </thead>
        <tbody>
         {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.work}</td>
              <button className="bg-green-700 p-2 rounded-lg shadow-md text-white hover:bg-green-900 m-2" onClick={(e) => navigate(`/update/${user.id}`)}>Editar</button>
              <button className="bg-red-700 p-2 rounded-lg shadow-md hover:bg-red-900 m-2" onClick={(e) => handleDelete(user.id)}>Excluir</button>
            </tr>
         )
          
         )}
        </tbody>
      </table>
    </div>
  )
}

