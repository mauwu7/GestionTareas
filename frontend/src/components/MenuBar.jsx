import * as Menubar from '@radix-ui/react-menubar';
import { useState } from 'react'
import { Icon } from '@mdi/react'
import { mdiBellOutline, mdiCog, mdiHelpBox, mdiSecurity } from '@mdi/js'
import styles from '../styles/Home.module.css'

export default function MenuBar({ LogOut }){
    return(
        <Menubar.Root>
            <Menubar.Menu>

                <Menubar.Trigger>
                    <Icon path={mdiCog} size={1.5}/>
                </Menubar.Trigger>
                <Menubar.Portal>
                    <Menubar.Content className={styles.MenuBarTrigger} align='end'>
                        <Menubar.Item className={styles.MenuBarItem} onSelect={() => LogOut()}>Log Out</Menubar.Item>
                        <Menubar.Item className={styles.MenuBarItem}>Profile configuration</Menubar.Item>
                        <Menubar.Item className={styles.MenuBarItem}>Account information</Menubar.Item>
                    </Menubar.Content>
                </Menubar.Portal>
            </Menubar.Menu>

            <Menubar.Menu>
                <Menubar.Trigger>
                    <Icon path={mdiBellOutline} size={1.5}/>
                </Menubar.Trigger>
                <Menubar.Portal>
                    <Menubar.Content className={styles.MenuBarTrigger} align='end'>
                        <Menubar.Item className={styles.MenuBarItem}>Notifications</Menubar.Item>
                        <Menubar.Item className={styles.MenuBarItem}>Messages</Menubar.Item>
                        <Menubar.Item className={styles.MenuBarItem}>Others</Menubar.Item>
                    </Menubar.Content>
                </Menubar.Portal>
            </Menubar.Menu>

            <Menubar.Menu>
                <Menubar.Trigger>
                    <Icon path={mdiHelpBox} size={1.5}/>
                </Menubar.Trigger>
                <Menubar.Portal>
                    <Menubar.Content className={styles.MenuBarTrigger} align='end'>
                        <Menubar.Item className={styles.MenuBarItem}>Help</Menubar.Item>
                    </Menubar.Content>
                </Menubar.Portal>
            </Menubar.Menu>

            <Menubar.Menu>
                <Menubar.Trigger>
                    <Icon path={mdiSecurity} size={1.5}/>
                </Menubar.Trigger>
                <Menubar.Portal>
                    <Menubar.Content className={styles.MenuBarTrigger} align='end'>
                        <Menubar.Item className={styles.MenuBarItem}>Support</Menubar.Item>
                        <Menubar.Item className={styles.MenuBarItem}>Security</Menubar.Item>
                    </Menubar.Content>
                </Menubar.Portal>
            </Menubar.Menu>
        </Menubar.Root>
    )
}