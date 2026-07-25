import Header from "../../components/Header/Header"
import './Home.css'
import meIndexImg from '../../assets/images/me-index.jpeg'

function Home(){
	return (
		<section className="section__home">
			<Header page={'home'}/>
			<div className="container d-md-flex py-5 gap-5 align-items-center justify-content-around" style={{maxWidth : 'var(--max-width)'}}>
				<div>
					<div className="text-center mt-3">
						<h1 className="title__home m-0 p-0 display-3">Full-stack <br className="d-none d-md-block" />Developer</h1>
						<p className="fs-4">Linguagens</p>
					</div>
					<div className="linguages__home">
						<i className="devicon-html5-plain colored"></i>
						<i className="devicon-css3-plain colored"></i>
						<i className="devicon-javascript-plain colored"></i>
						<i className="devicon-java-plain colored"></i>
						
						<i className="devicon-python-plain colored"></i>
						<i className="devicon-flutter-plain colored"></i>
						<i className="devicon-mysql-plain colored"></i>
						<i className="devicon-php-plain colored"></i>
						<i className="devicon-postgresql-plain colored"></i>
						<i className="devicon-github-plain colored"></i>
						<i className="devicon-git-plain colored"></i>
					</div>
				</div>
				<div className="image__home d-none d-md-block">
					<img className="w-100 h-100 object-fit-cover" src={meIndexImg} />
				</div>
			</div>
		</section>
	)
}

export default Home