import './App.css'
function Header(){
  return(
    <>
    <h2 className='header'>hi Header</h2>
    </>
  )
}

function Welcome() {
  return(
    <>
    <h2>welcome to uki</h2>
    </>
  )
}

function Footer() {
  return(
    <>
    <h2 className='footer'>hello Footer</h2>
    </>
  )
}

function App() {
  return (
    <>
      <div>
        <Header/>
        <Welcome />
        <Footer/>
      </div>
    </>
  )
}

export default App;
