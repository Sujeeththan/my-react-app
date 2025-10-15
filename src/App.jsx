import './App.css'
import StudentProfile from './components/studentProfile.jsx';

function App() {

  return (
   <>
    <StudentProfile name="Sujeeth" email="sujeeth@gmail.com" isPresent="true" />
    <StudentProfile name="Sujeeththan" email='sujee@gmail.com' />
   </>
  )
} 

export default App;
