import { Routes, Route } from 'react-router-dom';
// import Header from 'components/Header';
import SplashHeader from 'components/HeaderAlt';
import Home from './components/home/Home';
import './App.css';

function App() {
    return (
        <div className="App">
            {/* <Header /> */}
            <SplashHeader />
            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>
        </div>
    );
}

export default App;
