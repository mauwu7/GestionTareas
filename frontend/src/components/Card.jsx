import styles from '../styles/Card.module.css'
import { mdiShareAll, mdiStarPlusOutline, mdiEyePlusOutline } from '@mdi/js'
import { Icon } from '@mdi/react'

export default function Card({title, description, id}){

    return(
        <div key={id} className={styles.card}>
            <h3>{title}</h3>
            <p>
                {description}
            </p>
            <div>
                <Icon path={mdiEyePlusOutline} size={1} />
                <Icon path={mdiShareAll} size={1}/>
                <Icon path={mdiStarPlusOutline} size={1}/>
            </div>
        </div>
    )
}