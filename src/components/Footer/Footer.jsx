import './Footer.css'

function Footer(){
  return (
    <footer className="text-light py-5">
      <div className="container d-flex justify-content-between align-items-center" style={{maxWidth: 'var(--max-width)'}}>
        <p className="m-0">&copy; 2026 Eduardo Goes. Todos os direitos reservados.</p>
        <div className="d-flex gap-4">
          <a className="social-networks" href="https://www.linkedin.com/in/eduardo-kern-goes/" target="_blank" rel="noopener noreferrer">
            <i className="me-1 bi bi-linkedin"></i>Linkedin
          </a>
          <a className="social-networks" href="https://www.instagram.com/ek_goess/" target="_blank" rel="noopener noreferrer">
            <i className="me-1 bi bi-instagram"></i>Instagram
          </a>
          <a className="social-networks" href="https://github.com/EduardoKernGoes" target="_blank" rel="noopener noreferrer">
            <i className="me-1 bi bi-github"></i>GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer