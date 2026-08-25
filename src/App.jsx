import { useEffect, useState } from "react";
import User from "./componetes/User";

function App() {
    const [users, setUsers] = useState([])

    useEffect(() => {
      fetch('https://dummyjson.com/users')
      .then((resposta) =>  resposta.json())
      .then((dados) => setUsers(dados.users));
    }, [])

    return(
      <div>
        <h1>Lista de Usuários</h1>

        <hr />

        {users.map((user) => {

           console.log(user.firstName, user.lastName)
          return(
            <User 
              key={user.id}
              imagem={user.image}
              nome={`${user.firstName} ${user.lastName}`}
              idade={user.age}
              genero={user.gender}
              email={user.email}
              telefone={user.phone}
              empresa={user.company.name}
              cargo={user.company.title}
              cidade={user.address.city}

            />
          )

        })}
      </div>  
    )
}

export default App;