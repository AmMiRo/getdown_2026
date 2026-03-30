import { Routes, Route } from 'react-router-dom';
// import SplashHeader from 'components/header/HeaderAlt';
import Header from 'components/header';
import Home from './components/home';
import './App.css';

function App() {
    return (
        <div className="App">
            <Header />
            {/* <SplashHeader /> */}
            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>
        </div>
    );
}

export default App;
