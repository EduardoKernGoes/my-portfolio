import './Header.css'

function Header({page}){
	return(
		<header className="container py-4">
			<nav className="navbar navbar-expand-md" aria-label="Navbar navigation">
				<div className="container-fluid px-0">
					<h1 className="navbar-brand mb-0 logo">Eduardo Goes</h1>

					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
						<span className="navbar-toggler-icon"></span>
					</button>
					
					<div id="navbarNav" className="collapse navbar-collapse justify-content-end">
						<ul className="navbar-nav gap-3 pt-3 pt-md-0">
							<li className="nav-item">
								<a className={(page === 'home') ? "nav-link activated" : "nav-link"} href="/module-2/exercise-lists/index.html">Home</a>
							</li>
							<li className="nav-item">    
								<a className={(page === 'sobre') ? "nav-link activated" : "nav-link"} href="/module-2/exercise-lists/pages/about-me.html">Sobre</a>
							</li>
							<li className="nav-item">
								<a className={(page === 'contato') ? "nav-link activated" : "nav-link"} href="/module-2/exercise-lists/pages/contact.html">Contato</a>
							</li>
						</ul>
					</div>
				</div>
			</nav>
		</header>
	)
}

export default Header