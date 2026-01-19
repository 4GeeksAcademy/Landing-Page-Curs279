import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Navbar from './components/Navbar';
import Jumbotron from './components/Jumbotron';
import Cards from './components/Cards';
import Footer from './components/Footer';

const cards = [
	{
		image: "data:image/jpeg;base64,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",
		title: "4Geeks",
		description: "Aprende Habilidades Tech, Libérate",
	},
	{
		image: "https://picsum.photos/id/26/4209/2769",
		title: "Orden",
		description: "Básico para llevar",
	},
	{
		image: "https://picsum.photos/id/20/3670/2462",
		title: "Estudio",
		description: "Estudiar es avanzar",
	},
	{
		image: "https://picsum.photos/200/300",
		title: "Algo random",
		description: "Lo que salga seguro es bonito",
	}
];


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Navbar/>
    <Jumbotron/>
		<div className="container">
				<div className="row">
					{cards.map((item, index) => (
						<div className="col-12 col-lg-3 mb-4" key={index}>
							<Cards cards={item} />
						</div>
					))}
				</div>
		</div>
    <Footer/>
  </React.StrictMode>,
)
