'use client'

import { useState } from 'react'

export default function Button() {
    const [nome, setNome] = useState("sujeito programador")


    function HandleChangeName() {
        setNome("Gabriel")
        
    }


    return (
        <div>
            <button onClick={HandleChangeName}>alterar nome</button><br />
            <h3>Nome:{nome}</h3>
        </div>
    )
}