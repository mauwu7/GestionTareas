import * as Menubar from '@radix-ui/react-menubar';
import { useState } from 'react'
import Icon from '@mdi/react'
import { mdiBellOutline, mdiCog, mdiHelpBox, mdiSecurity } from '@mdi/js'

export default function MenuBar(){
    return(
        <Menubar.Root>
            <Menubar.Menu>
                <Menubar.Trigger>PersonalAccount</Menubar.Trigger>
                <Menubar.Portal>

                    <Menubar.Content>
                        <Menubar.Item>Log Out</Menubar.Item>
                    </Menubar.Content>

                </Menubar.Portal>
            </Menubar.Menu>
        </Menubar.Root>
    )
}