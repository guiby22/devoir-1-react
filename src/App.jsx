import Header from './components/Header';
import Carte from './components/Carte';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'system-ui, sans-serif' }}>
      <Header />

      <main style={{
        flex: 1,
        maxWidth: '960px',
        width: '100%',
        margin: '2rem auto',
        padding: '0 1rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.5rem'
      }}>
        <Carte
          categorie="Étape 1"
          titre="Configuration Vite"
          description="Initialisation rapide d'un environnement React moderne avec Node.js et npm."
        />
        <Carte
          categorie="Étape 2"
          titre="Architecture Composants"
          description="Découpage de l'interface en blocs réutilisables : Header, Carte et Footer."
        />
        <Carte
          categorie="Étape 3"
          titre="Versioning GitHub"
          description="Suivi des modifications avec Git et publication du code sur un dépôt public."
        />
      </main>

      <Footer />
    </div>
  );
}