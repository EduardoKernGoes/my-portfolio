import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Contact.css'

function Contact(){
  const navigate = useNavigate()

  const [enterprise, setEnterprise] = useState(false)
  const [job, setJob] = useState('')

  function changeEnterprise() {setEnterprise(e => (e === false ? true : false))}

  const changejob = (e) => {setJob(e.target.value)}

  function send(e){
    e.preventDefault()
    alert('Mensagem enviada com sucesso!\nObrigado pela confiança, em breve entrarei em contato.')
    navigate('/')
  }
  

  return(
    <section className="section__contact container py-4">
      <p style={{textIndent : '50px'}}>
        Gostou do meu trabalho e quer transformar sua próxima grande ideia em um projeto real e funcional? Estou sempre aberto a novos desafios e pronto para solucionar o seu problema da melhor maneira possível. Entre em contato comigo para podermos conversar mais sobre:
      </p>

      <ul className="ps-5">
        <li>
          <h2 className="fs-5">E-mail: edugoes215@gmail.com</h2>
        </li>
        <li>
          <h2 className="fs-5">Telefone: (51) 992590841</h2>
        </li>
      </ul>

      <p>Caso deseje algo mais simples e rápido:</p>
      
      <form className="row" onSubmit={send}>
        <div className="col-md-4">
          <label className="form-label" htmlFor="name"><strong className='strong__contact'>* </strong>Nome:</label>
          <input className="form-control" id="name" type="text" required />
        </div>
        <div className="col-md-4">
          <label className="form-label" htmlFor="email"><strong className='strong__contact'>* </strong>Email:</label>
          <input className="form-control" id="email" type="email" required />
        </div>
        <div className="col-md-4">
          <label className="form-label" htmlFor="phone">Telefone:</label>
          <input className="form-control" id="phone" type="tel" />
        </div>

        <div className="col-12 mt-4" >
          <div className="form-check form-switch d-flex align-items-center gap-3">
            <input className="form-check-input" type="checkbox" id="isEnterprise" style={{cursor : 'pointer'}} onChange={changeEnterprise}/>
            <label className="form-check-label" htmlFor="isEnterprise" style={{cursor : 'pointer'}}>
              Sou uma empresa?
            </label>
          </div>
        </div>

        <div className={enterprise ? "col-12" : "col-12 d-none"}>
          <div className="row">
            <div className="col-md-6 mt-2">
              <label className="form-label" htmlFor="companyName"><strong className='strong__contact'>* </strong>Nome da empresa:</label>
              <input className="form-control" id="companyName" type="text" />
            </div>
            <div className="col-md-6 mt-2">
              <label className="form-label" htmlFor="companyWebSite">Site/Linkedin:</label>
              <input className="form-control" id="companyWebSite" type="url" placeholder="Ex: https://..." />
            </div>
            <div className="col-md-4 mt-2">
              <label className="form-label" htmlFor="jobLink">Link da vaga:</label>
              <input className="form-control" id="jobLink" type="url" placeholder="Ex: https://..." />
            </div>
            <div className="col-md-5 mt-2">
              <label className="form-label" htmlFor="jobPosition">Cargo:</label>
              <div className={(job === 'other') ?  'input-group' : ''}>
                <select id="selectPositions" className={(job == 'other') ? "form-select flex-grow-0 w-auto" : "form-select"} onChange={changejob}>
                  <option>Escolha uma opção</option>
                  <option value="dev-front-end">Dev. Front-end</option>
                  <option value="dev-back-end">Dev. Back-end</option>
                  <option value="dev-full-stack">Dev. Full-stack</option>
                  <option value="dev-java">Dev. Java</option>
                  <option value="dev-php">Dev. PHP</option>
                  <option value="other">Outro</option>
                </select>
                <input id="jobPosition" className={(job === 'other') ? "form-control" : "form-control d-none"} type="text" />
              </div>
            </div>
            <div className="col-md-3 mt-2">
              <label className="form-label" htmlFor="jobSalary">Salário:</label>
              <div className="input-group">
                <select className="form-select flex-grow-0 w-auto">
                  <option selected>R$</option>
                  <option>$</option>
                  <option>&euro;</option>
                </select>
                <input type="number" className="form-control" />
                <span className="input-group-text">.00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 mt-4">
          <label className="form-label" htmlFor="description"><strong className='strong__contact'>* </strong>Fale um pouco mais sobre:</label>
          <textarea className="description__contact form-control" id="description" required></textarea>
        </div>

        <button className="btn btn-primary col-1 mx-auto mt-5" type="submit">Enviar</button>
      </form>
    </section>
  )
}

export default Contact