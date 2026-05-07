import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Statistics } from './components/Statistics';
import { Gallery } from './components/Gallery';
import { Charts } from './components/Charts';
import { Letter } from './components/Letter';
import './styles/global.css';
import heartImg from '../memories/heart.png';

function App() {
  return (
    <div className="app">
      <div className="heart-container">
        {Array.from({ length: 10 }).map((_, index) => (
          <img src={heartImg} alt="Heart" key={index} className={`heart heart-${index + 1}`} />
        ))}
      </div>
      <Header />
      <Hero />
      <Letter />
      <Statistics />
      <Gallery />
      <footer style={{
        textAlign: 'center',
        padding: 'var(--spacing-2xl)',
        color: 'var(--text-light)',
        backgroundColor: 'var(--card-bg)',
        marginTop: 'var(--spacing-2xl)'
      }}>
        <p>Thank you for being with me!</p>
      </footer>
    </div>
  );
}

export default App;
