import { Link } from 'react-router-dom'
import './Header.css'

function Header({page}){
	return(
		<div style={(page === 'home') ? {} : {background: 'var(--primary)'}}>
			<header className="container py-2" style={{maxWidth : 'var(--max-width)'}}>
				<nav className="navbar navbar-expand-md" aria-label="Navbar navigation">
					<div className="container-fluid px-0">
						<h1 className="navbar-brand mb-0 logo__header">Eduardo Goes</h1>

						<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
							<span className="navbar-toggler-icon"></span>
						</button>
						
						<div id="navbarNav" className="collapse navbar-collapse justify-content-end">
							<ul className="navbar-nav gap-3 pt-3 pt-md-0">
								<li className="nav-item">
									<Link to='/' className={(page === 'home') ? "nav-link link__header activated__header" : "nav-link link__header"} >
										Home
									</Link>
								</li>
								<li className="nav-item">
									<Link to='/about' className={(page === 'about') ? "nav-link link__header activated__header" : "nav-link link__header"} >
										Sobre
									</Link>
								</li>
								<li className="nav-item">
									<Link to='/contact' className={(page === 'contact') ? "nav-link link__header activated__header" : "nav-link link__header"} >
										Contato
									</Link>
								</li>
							</ul>
						</div>
					</div>
				</nav>
			</header>
		</div>
	)
}

export default Header