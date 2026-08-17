import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import IpLookup from './components/IpLookup.jsx'

function App() {
  return (
    <div className="app-shell d-flex flex-column min-vh-100">
      <div className="map-background" aria-hidden="true"><iframe src="https://www.google.com/maps?hl=ar&z=3&output=embed" title="خلفية خريطة" tabIndex="-1" /></div>
      <Header />
      <main className="main-content flex-grow-1 d-flex align-items-center py-5"><IpLookup /></main>
      <Footer />
    </div>
  )
}

export default App
