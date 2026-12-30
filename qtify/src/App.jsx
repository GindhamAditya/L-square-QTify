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
  sectionType="album"
/>

<Section
  title="New Albums"
  endpoint="https://qtify-backend.labs.crio.do/albums/new"
  sectionType="album"
/>

<Section
  title="Songs"
  endpoint="https://qtify-backend.labs.crio.do/songs"
  sectionType="song"
/>
    </>
    
  )
}
export default App

