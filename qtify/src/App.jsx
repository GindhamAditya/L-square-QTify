import Navbar from './Components/Navbar/Navbar.jsx'
import Hero from './Components/Hero/Hero.jsx'
import Section from './Components/Section/Section.jsx'

function App() {

  return (
    <>
    <Navbar/>
    <Hero/>
   <Section
  title="Top Albums"
  endpoint="https://qtify-backend.labs.crio.do/albums/top"
/>

<Section
  title="New Albums"
  endpoint="https://qtify-backend.labs.crio.do/albums/new"
/>
    </>
    
  )
}
export default App

