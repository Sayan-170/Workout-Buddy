
import './App.css';
import {BrowserRouter,Route,Routes} from 'react-router-dom'
// pages component import
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Workoutdetails from './components/Workoutdetails'
import { WorkoutContextProvider } from './components/Workoutcontext';

function App() {
  return (
    <>
     <WorkoutContextProvider>
    <BrowserRouter>
    <Navbar/>
      <div className='pages'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          
        </Routes>
      </div>
    </BrowserRouter>
    </WorkoutContextProvider>
    </>
  );
}

export default App;
