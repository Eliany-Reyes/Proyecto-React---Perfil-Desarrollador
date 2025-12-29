import { useState } from "react"

export function PerfilDesarrollador ({formatUserName, userName, seguidorInicial, children}) {

    const [isFollowing, setIsFollowing] = useState(false)

    const [contador, setContador] = useState(seguidorInicial)


    let text;
    if (isFollowing === true) {
        text = 'Siguiendo';
    } else {
        text = 'Seguir';
    }

    //Boton para cambiar si esta siguiendo o no
    let buttonClassName;
    if (isFollowing === true) {
        buttonClassName = 'desarrollador-followCard-button is-following';
    } else {
        buttonClassName = 'desarrollador-followCard-button';
    }

    const handleClick = () => {
        if (isFollowing === true) {
            setContador(contador - 1);
        } else {
            setContador(contador + 1);
        }

        setIsFollowing(!isFollowing)
    }

    console.log(isFollowing)

    return (
         <article className='desarrollador-followCard '>
            <header className='desarrollador-followCard-header'>
                <img 
                 className='desarrollador-followCard-avatar'
                 alt="El avatar de midudev" 
                 src= {`https://unavatar.io/${userName}`} />
                <div className="desarrollador-followCard-info">
                    <strong>{children}</strong>
                    <span className=".desarrollador-followCard-infoUserName">{formatUserName(userName)}</span>
                     <span className=".desarrollador-followCard-infoUserName">{contador} Seguidores </span>
                </div>
            </header>

            <aside>
                <button className={buttonClassName} onClick= {handleClick}>
                    {text}
                </button>
            </aside>
       </article>
    )
}