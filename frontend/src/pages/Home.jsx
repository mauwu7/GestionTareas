import { useNavigate } from "react-router-dom"
import styles from '../styles/Home.module.css'
import Card from '../components/Card'
import MenuBar from "../components/MenuBar";
import { Icon } from '@mdi/react';
import { useEffect, useState } from "react";
import grupoService from "../services/grupoService";

import { mdiViewDashboard, mdiHome, mdiCardAccountDetailsOutline, mdiMessage, mdiNoteMultiple, mdiAccountGroup, mdiAccount, mdiNoteEdit } from "@mdi/js";


export default function Home ({ setToken, token }){

    const navigate = useNavigate()

    const [grupos, setGrupos] = useState([])
    


    useEffect(() => {
        let ignore = false
    
        async function startFetching(){
            let response = await grupoService.getGrupos(token)
            if(!ignore) {
                setGrupos(response)
                setArr(response)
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
                            <p>Home</p>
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
                            <p>Grupos</p>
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
                <section className={styles.sectionMain}>
                    <h2>Your Groups</h2>
                    <h2>Announcements</h2>
                    <section>
                        { grupos.length == 0 ? 
                        <p>Looks like you don't have any groups yet!</p>
                        :grupos.length <= 4 ? 
                        grupos.map((grupo) => <Card key={grupo.nombreGrupo} title={grupo.nombreGrupo} description={grupo.descripcionGrupo}/>) 
                        :grupos.slice(0, 3).map((grupo) => <Card key={grupo.nombreGrupo} title={grupo.nombreGrupo} description={grupo.descripcionGrupo}/>)
                        }
                        {grupos.length > 4  && <p style={{alignSelf: 'center'}}>Ver mas</p>}
                    </section >
                    <aside>
                        <article className={styles.asideArticle}>
                            <div style={{borderBottom: '1px solid #adadad'}}>
                                <h3>Site Maintenance</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                                    Quisque nec orci enim. Vestibulum sed nisi eget nibh porta lobortis. 
                                    Sed malesuada turpis at laoreet semper.
                                </p>
                            </div>
                            <div style={{borderBottom: '1px solid #adadad'}}>
                                <h3>Community Share Day</h3>
                                <p>Mauris vestibulum enim a commodo rutrum. 
                                    Vestibulum rhoncus nulla lorem, sit amet molestie diam imperdiet scelerisque. 
                                    Donec ipsum ante, dapibus eget orci non, volutpat placerat enim. 
                                    In est tortor, elementum ac hendrerit quis, blandit quis augue.
                                </p>
                            </div>
                            <div>
                                <h3>Updated Privacy Policy</h3>
                                <p>Aliquam vel vehicula libero. Nulla felis urna, cursus ac dui in, lobortis sollicitudin mauris.</p>
                            </div>
                        </article>
                        <h2 style={{alignSelf:"center"}}>Tasks</h2>

                        <article className={styles.asideArticleTasks}>
                            
                            <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>
                            
                            <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>
                            
                            <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>

                           <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>
                            
                            <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>
                            
                            <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>
                            
                            <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>

                            <div>
                                <Icon path={mdiNoteEdit} size={2}/>
                                <h4>Task 1</h4>
                            </div>

                        </article>
                    </aside>
                </section>
            </main>

        </div>
    )
}