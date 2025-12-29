import { PerfilDesarrollador } from "./PerfilDesarrollador";


export function App () {

    const formatUserName = (userName) => `@${userName}`
    

    return (
        
       <section className="App">
       
        <h1 className="titulo"> Desarrolladores Destacados </h1>
        
       <PerfilDesarrollador formatUserName={formatUserName} userName="gaearon" seguidorInicial={100}> 
        Dan Abramov
       </PerfilDesarrollador>

       <PerfilDesarrollador formatUserName={formatUserName} userName="addyosmani" seguidorInicial={250} >
        Addy Osmani
       </PerfilDesarrollador>

       <PerfilDesarrollador formatUserName={formatUserName} userName="midudev" seguidorInicial={355}>
        Miguel Angel Duran
        </PerfilDesarrollador>
       </section>
    )

}