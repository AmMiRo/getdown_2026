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
import Contact from 'components/contact';
import './App.css';

function App() {
    return (
        <div className="App">
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Registration />} />
                <Route path="/talent/instructors" element={<Instructors />} />
                <Route path="/talent/music" element={<Music />} />
                <Route path="/parties" element={<Parties />} />
                <Route path="/workshops" element={<Workshops />} />
                <Route path="/comps" element={<Competitions />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/venues" element={<Venues />} />
                <Route path="/sponsors" element={<Sponsors />} />
                <Route path="/about/org" element={<Organization />} />
                <Route path="/about/crew" element={<Crew />} />
                <Route path="/about/policies" element={<Policies />} />
                <Route path="/about/faq" element={<FAQ />} />
                <Route path="/about/contact" element={<Contact />} />
            </Routes>
        </div>
    );
}



export default App;
