
import { BrowserRouter , Routes , Route ,Link ,useNavigate, Outlet } from "react-router-dom" ;
import { useEffect } from "react";

function App() {
  return <div>
    <BrowserRouter>
    <Routes>
      <Route path ="/" element={<Layout/>}>
        <Route path="/neet/online-coaching-class-11" element={<Class11Program/>}/>
        <Route path="/neet/online-coaching-class-12" element={<Class12Program/>}/>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="*" element={<ErrorPage/>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  </div>
}

function Layout(){
  return <div style={{height:"100vh"}}>
    <Header/>
    <div style={{height: "80vh"}}>
      <Outlet />
    </div>
    <Footer/>
     
  </div>
}


function Header(){
  return <div style={{display:"flex" , justifyContent:"space-between"}}>
    <Link to="/">Allen</Link> |{" "}
    <Link to="/neet/online-coaching-class-11">Class 11</Link> |{" "}
    <Link to="/neet/online-coaching-class-12">Class 12</Link>
  </div>
}


function Footer(){
  return <div  style={{margin: 100 ,borderTopColor:"gray"}}>
      <center>
        Footer  | contact us
      </center>
  </div>
}

function ErrorPage(){
  return <div style={{display:"flex" ,justifyContent:"center" ,margin: 400}}>
    <b>
      <h1>Error 404</h1>
    </b>
  </div>
   
}

function LandingPage(){
  return <div>
    Welcome to allen 
  </div>
}

function Class11Program(){
  return <div>
    Neet Program for class 11
  </div>
}

function Class12Program(){
  const navigate = useNavigate() ;
  const timer = useEffect( ()=>{
     setTimeout(()=>{
      navigate("/")
    },5000);
    return ()=>{
      clearTimeout(timer);
    }
  },[]
  )

  return <div>
    Neet Program for class 12 
  </div>
}

export default App
