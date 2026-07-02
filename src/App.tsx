import { useEffect, useState } from "react"
import NavBar from  "../components/NavBar"
import Hero from "../components/Hero"
import Loader from  "../components/Loader"
import ScrollProgress from "../components/ScrollBar"
import ProjectShowCase from "../components/ProjectShowCase"


function App() {
  const [loading , setLoading ] = useState<boolean>(true)

  useEffect(() =>{
    const timer = setTimeout(() =>{
      setLoading(false)
    }, 100)

    return () => clearInterval(timer);
  }, [])


  return (
    <> 
      <ScrollProgress/>
      <Loader loading={loading}/>
      <NavBar />   
      <Hero /> 
      <ProjectShowCase />
    
      {/* <Footer />  */}
    </>
  )
}

export default App
