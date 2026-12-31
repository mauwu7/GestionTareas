import { Icon } from '@mdi/react'
import { mdiNoteEdit } from '@mdi/js'
import Card from './Card'
import styles from '../styles/Home.module.css'
import { useOutletContext } from 'react-router-dom'

export default function HomeC() {

    const grupos = useOutletContext()

    return (
        <section className={styles.sectionMain}>
            <h2>Your Groups</h2>
            <h2>Announcements</h2>

            <section>
                {grupos.length === 0
                    ? <p>Looks like you don't have any groups yet!</p>
                    : grupos.length <= 4
                        ? grupos.map((grupo) => (
                            <Card
                                key={grupo.nombreGrupo}
                                title={grupo.nombreGrupo}
                                description={grupo.descripcionGrupo}
                            />
                        ))
                        : grupos.slice(0, 3).map((grupo) => (
                            <Card
                                key={grupo.nombreGrupo}
                                title={grupo.nombreGrupo}
                                description={grupo.descripcionGrupo}
                            />
                        ))
                }
                {grupos.length > 4 && <p style={{ alignSelf: 'center' }}>Ver mas</p>}
            </section>

            <aside>
                <article className={styles.asideArticle}>
                    <div style={{ borderBottom: '1px solid #adadad' }}>
                        <h3>Site Maintenance</h3>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Quisque nec orci enim. Vestibulum sed nisi eget nibh porta lobortis.
                            Sed malesuada turpis at laoreet semper.
                        </p>
                    </div>
                    <div style={{ borderBottom: '1px solid #adadad' }}>
                        <h3>Community Share Day</h3>
                        <p>
                            Mauris vestibulum enim a commodo rutrum.
                            Vestibulum rhoncus nulla lorem, sit amet molestie diam imperdiet scelerisque.
                            Donec ipsum ante, dapibus eget orci non, volutpat placerat enim.
                            In est tortor, elementum ac hendrerit quis, blandit quis augue.
                        </p>
                    </div>
                    <div>
                        <h3>Updated Privacy Policy</h3>
                        <p>
                            Aliquam vel vehicula libero. Nulla felis urna, cursus ac dui in,
                            lobortis sollicitudin mauris.
                        </p>
                    </div>
                </article>

                <h2 style={{ alignSelf: 'center' }}>Tasks</h2>

                <article className={styles.asideArticleTasks}>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                    <div>
                        <Icon path={mdiNoteEdit} size={2} />
                        <h4>Task 1</h4>
                    </div>
                </article>
            </aside>
        </section>
    )
}