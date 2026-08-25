import './User.css'

function User({imagem, nome, idade, genero, email, telefone, empresa, cargo, cidade}) {
    return(
        <div className='card-user'>
            <div className='title'>
                <div className='photo'>
                    <img src= {imagem} alt="" />
                </div>

                <div className='info-principal'>
                    <h2>{nome}</h2>
                    <p>{idade} | {genero}</p>
                </div>
            </div>

            <div className='data'>
                    <p><span>Email:</span> {email}</p>
                    <p><span> Telefone:</span> {telefone}</p>
                    <p><span>Empresa:</span> {empresa}</p>
                    <p><span>Cargo:</span> {cargo}</p>
                    <p><span>Cidade:</span> {cidade}</p>
            </div>
        </div>
    )
}

export default User;