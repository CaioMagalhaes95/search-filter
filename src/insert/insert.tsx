import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


export default function Insert(){
    const [data, setData] = useState({name: '', work: ''})
    const navigate = useNavigate()

    function handleData(e: any){
        e.preventDefault();
        if(!data.name.trim() || !data.work.trim())
        {
            alert("Preencha tudo ai")
            return;
        }
        
        axios.post("http://localhost:3000/users", data)
        .then(res => {console.log(res)
            if(res === null){
                alert("Campos vazios")
            }
                        navigate("/")}
    )
        .catch(err => console.log(err))
    }

    return (
        <form className="mx-50 mt-5 flex flex-col center justify-center items-center border  rounded shadow-lg" onSubmit={handleData}>
            <input name="name" placeholder="Name..." className="border rounded shadow-md p-2 m-2"
            onChange={(e) => setData({...data, name: e.target.value})}
            />
            <input name="work" placeholder="Work..." className="border rounded shadow-md p-2 m-2"
            onChange={(e) => setData({...data, work: e.target.value})}
            />
            
            <button type="submit" className="bg-green-400 shadow-md rounded m-1 p-1 hover:bg-green-600 w-30 ">Criar</button>
            <button type="button" className="bg-gray-300 shadow-md rounded w-30 m-1 p-1 hover:bg-gray-500 transition duration-300" onClick={(e) => navigate("/")}>Voltar </button>
        </form>
    )
}