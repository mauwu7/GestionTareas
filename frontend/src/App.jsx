import Login from './pages/Login'
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Main from './pages/Main'
import HomeC from './components/HomeC'
import Groups from './components/Groups'


function App() {

    const [token, setToken] = useState(null)
    const [checkingSession, setCheckingSession] = useState(true)

    useEffect(()=>{
        const loggedUserJSON = window.localStorage.getItem('loggedUser')
        if(loggedUserJSON){
            try{
              setToken(JSON.parse(loggedUserJSON))

            }
            catch{
                window.localStorage.removeItem('loggedUser')
            }
        }
        setCheckingSession(false)
     },[]) 

     if(checkingSession) return null

     /*Corregir que Groups sea un componente y no una pagina  */
    return(
        <Routes>                                      
            {!token ?     
            <>
              <Route path='/' element={<Login setToken={setToken}/>}/>
              <Route path='/create' element={<Register/>}/>            
            </>:
            <>
              <Route element={<Main setToken={setToken} token={token}/>}>
                <Route path='/' element={<HomeC />}/>
                <Route path='/grupos' element={<Groups />}/>
              </Route>
            </> 
            }
        </Routes>
    )
}
export default App
