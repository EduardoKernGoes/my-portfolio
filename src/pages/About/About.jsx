import './About.css'
import image1 from '../../assets/images/about-me-image-1.jpeg'
import image2 from '../../assets/images/about-me-image-2.jpeg'

function About(){
  return (
    <>
      <section class="sections__about clearfix">
        <div class="image-wrapper-1__about d-flex justify-content-center align-items-center">
          <div className='image-div__about'>
            <img class="object-fit-cover img-fluid" src={image1} />
          </div>
        </div>
        <div class="text-wrapper-1__about">
          <p>
            <span class="fs-3">Muito prazer, sou o Eduardo Goes</span>, um desenvolvedor focado em construir soluções tecnológicas sólidas, escaláveis e com excelentes experiências de usuário. Minha jornada na programação é movida pela curiosidade contínua e pela vontade de resolver problemas reais através da tecnologia.
          </p>
          <p>
            Atualmente, divido meu tempo de desenvolvimento entre o ecossistema web e o mobile. No front-end web, trabalho construindo interfaces modernas e responsivas utilizando HTML, CSS, JavaScript, além de tecnologias como React e TypeScript - que utilizei para desenvolver o sistema Adotar&Amar, que foca em ajudar animais a serem adotados. No universo mobile, dou vida a ideias utilizando Flutter e React Native.
          </p>
        </div>
      </section>
      <section class="sections__about flex-row-reverse clearfix">
        <div class="image-wrapper-2__about d-flex justify-content-center align-items-center">
          <div className='image-div__about'>
            <img class="object-fit-cover img-fluid" src={image2} />
          </div>
        </div>
        <div class="text-wrapper-2__about">
          <p>
            Longe das IDEs e códigos, sou um grande entusiasta do mercado financeiro. Dedico meu tempo livre ao estudo de investimentos e gestão de patrimônio, focando em estratégias de geração de renda mensal e construção de longo prazo, distribuindo meu capital entre Fundos Imobiliários, ações nacionais e internacionais, sem nunca abrir mão da segurança — mantendo minha reserva de emergência sempre acessível.
          </p>
          <p>
            Fora do ambiente de desenvolvimento, busco práticas minha leitura com temas como comportamento humano, história e finanças — aplicando na minha organização de ativos e estratégias de mercado. Mantenho uma rotina ativa praticando esportes semanais, como vôlei, futebol, corrida e musculação. Além disso, tenho um orgulho imenso das minhas raízes: cresci em uma família tradicionalista e frequento eventos gaudérios. É uma vivência que moldou quem eu sou e que me ensinou desde cedo o valor das nossas crenças e valores.
          </p>
        </div>
      </section>
    </>
  )
}

export default About