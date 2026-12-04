import { Icon } from '@mdi/react';
import React, { useState, useRef } from 'react';
import  useOnClickOutside  from '../hooks/useOnClickOutside';


export default function OptionMenu ({ IconOpt, options }){ 

    const[ isOpen, setIsOpen ] = useState(false)
    const[ selectedOption, setSelectedOption ] = useState(null)
    const handleOptionClick = (option) =>{
        setIsOpen(false)
        option()
    }
    const dropdownRef = useRef(null)

    useOnClickOutside(dropdownRef, () => setIsOpen(false))

    // console.log(options)

    return(
        <div onClick={ () => setIsOpen(!isOpen)} ref={dropdownRef}>
            <Icon path={`${IconOpt.path}`} size={IconOpt.size}/>
            { isOpen && (
                <ul>
                    {options.map((option) =>(
                        <li key={option.value} onClick={ () => handleOptionClick(option.action)}>
                            {option.label}
                        </li>
                        ))
                    }
                </ul>
            )}
        </div>
    )


}