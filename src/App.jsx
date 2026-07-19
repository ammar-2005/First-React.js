import Home from './Home.jsx'
import About from './about.jsx'
import Contact from './Contact.jsx'
import Nav from './Nav.jsx'
import './header.css'
import './App.css'
import Person from './Parent/Parent.jsx'
import Child from './Child/Child.jsx'
import AllProducts from './AllProdects/AllProducts.jsx'

function App() {
  const personData = {
    name: 'Ammar',
    age: 20,
    salary: 1000,
  }

  return (
    <>
      <Nav />
      <Home />
      <About />
      <Contact />
      <Person />
      <Child personDate={personData} />
      <AllProducts/>
    </>
  )
}

export default App
