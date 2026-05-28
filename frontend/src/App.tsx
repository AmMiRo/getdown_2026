import { Routes, Route } from 'react-router-dom';
import Header from 'components/header';
import Home from './components/home';
import Registration from 'components/registration';
import Instructors from 'components/instructors';
import Music from 'components/music';
import Parties from 'components/parties';
import Workshops from 'components/workshops';
import Competitions from 'components/competitions';
import Schedule from 'components/schedule';
import Venues from 'components/venues';
import Sponsors from 'components/sponsors';
import Organization from 'components/organization';
import Crew from 'components/crew';
import Policies from 'components/policies';
import FAQ from 'components/faq';
import Connect from 'components/connect';
import MHBLanding from 'components/MHBLanding';
import Merch from 'components/merch';
import Housing from 'components/housing';
import './App.css';

function App() {
    return (
        <div className="App">
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Registration />} />
                <Route path="/milehighbluesfarewell" element={<MHBLanding />} />
                <Route path="/merch" element={<Merch />} />
                <Route path="/talent/instructors" element={<Instructors />} />
                <Route path="/talent/music" element={<Music />} />
                <Route path="/dancing/parties" element={<Parties />} />
                <Route path="/dancing/workshops" element={<Workshops />} />
                <Route path="/dancing/comps" element={<Competitions />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/venues" element={<Venues />} />
                <Route path="/housing" element={<Housing />} />
                <Route path="/sponsors" element={<Sponsors />} />
                <Route path="/about/org" element={<Organization />} />
                <Route path="/about/crew" element={<Crew />} />
                <Route path="/about/policies" element={<Policies />} />
                <Route path="/about/faq" element={<FAQ />} />
                <Route path="/about/connect" element={<Connect />} />
            </Routes>
        </div>
    );
}

export default App;
