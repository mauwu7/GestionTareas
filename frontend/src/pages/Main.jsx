import { Outlet, useNavigate } from "react-router-dom"
import styles from '../styles/Home.module.css'
import MenuBar from "../components/MenuBar";
import { Icon } from '@mdi/react';
import { useEffect, useState } from "react";
import grupoService from "../services/grupoService";
import { Link } from "react-router-dom";


import { mdiViewDashboard, mdiHome, mdiCardAccountDetailsOutline, mdiMessage, mdiNoteMultiple, mdiAccountGroup, mdiAccount, mdiNoteEdit } from "@mdi/js";


export default function Home ({ setToken, token }){

    const navigate = useNavigate()

    const [grupos, setGrupos] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let ignore = false
    
        async function startFetching(){
            let response = await grupoService.getGrupos(token)
            if(!ignore) {
                setGrupos(response)
            }
        }
        startFetching()
        return () => {ignore=true}

    }, [])

    const logOut = () => {
        try{
            window.localStorage.removeItem('loggedUser')
            setToken(null)
            navigate('/')

        }catch(error){
            console.log("There was an error trying to remove the item")
        }
    } 

    

    return (
        <div className={styles.main}>
            <nav className={styles.nav}>
                <div className={styles.headerNav}>
                    <Icon path={mdiViewDashboard} size={2} color='white'/>
                    <h2>Dashboard</h2>
                </div>
                <section className={styles.navMenu}>
                    <ul className={styles.containerList}>
                        <li>
                            <Icon path={mdiHome} size={1.2}/>
                            <Link style={{textDecoration: 'none', color: 'inherit'}} to='/'><p>Home</p></Link>
                        </li>
                        <li>
                            <Icon path={mdiCardAccountDetailsOutline} size={1.2}/>
                            <p>Profile</p>
                        </li>
                        <li>
                            <Icon path={mdiMessage} size={1.2}/>
                            <p>Messages</p>
                        </li>
                        <li>
                            <Icon path={mdiNoteMultiple} size={1} />
                            <p>Tasks</p>
                        </li>
                        <li>
                            <Icon path={mdiAccountGroup} size={1} />
                            <Link style={{textDecoration: 'none', color: 'inherit'}} to='/grupos'><p>Grupos</p></Link>
                        </li>
                    </ul>
                </section>
            </nav>
            <main className={styles.body}>
                <header className={styles.headerMain}>
                    <div>
                        <Icon path={mdiAccount} size={4}/>
                        <div>
                            <p>Hi there,</p>
                            <p>Usuario administrador (@Hola)</p>
                        </div>
                    
                    </div>

                    {/** Por defecto MenuBar se renderiza como un div*/}
                    <MenuBar LogOut={logOut}/>
                </header>
                <Outlet context={grupos}/>
            </main>

        </div>
    )
}