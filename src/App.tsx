
import './App.css'
import Home from './home/home'
import {Routes, Route, BrowserRouter} from 'react-router-dom'
import Insert from './insert/insert'
import Update from './update/update'




function App() {

 
  
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="insert" element={<Insert />} />
        <Route path="/update/:id" element={<Update />} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
