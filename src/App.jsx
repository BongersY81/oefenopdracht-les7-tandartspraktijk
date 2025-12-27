


import Navigation from './components/navigation/Navigation';
import Home from './pages/home/Home';
import Whitening from './pages/whitening/Whitening';
import Appointments from './pages/appointments/Appointments'
import Cavities from './pages/cavities/Cavities';

import {Routes, Route} from 'react-router-dom';


function App() {




    return (
        <>
            <Navigation/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/gaatjes" element={<Cavities/>}/>
                <Route path="/afspraken" element={<Appointments/>}/>
                <Route path="/tanden-bleken" element={<Whitening/>}/>

            </Routes>


        </>
    );
}

export default App;