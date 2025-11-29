import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

export default function Update(){
    const [data, setData ] = useState({name: '', work: ''})
    const { id } = useParams()
    const navigate = useNavigate();

    function handleUpdate(e: any){
        e.preventDefault();
        axios.put(`http://localhost:3000/users/` + id, data)
        .then(res => {console.log(res)
                        navigate("/")
        }
        )
        .catch(err => console.log(err))
    }

    useEffect(() => {
        axios.get(`http://localhost:3000/users/` + id)
        .then(res => 
            {setData(res.data)}
        )
        .catch(err => console.log(err))
    }, [])


return(
    <form className="flex flex-col mx-50 mt-4 center justify-center items-center border p-4 rounded shadow-lg" onSubmit={handleUpdate} >
            <input className="border rounded shadow-md p-2 m-2"
            value={data.name}
            onChange={(e) => setData({...data, name: e.target.value})}
            />
            <input className="border rounded shadow-md p-2 m-2"
            value={data.work}
            onChange={(e) => setData({...data, work: e.target.value})}
            />
            <button className="bg-green-400 shadow-md rounded m-1 p-1 hover:bg-green-600 w-30 ">Criar</button>
            <button className="bg-gray-300 shadow-md rounded m-1 p-1 w-30 hover:bg-gray-500 transition duration-300">Voltar</button>
        </form>
)
}