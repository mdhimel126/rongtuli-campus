import {Routes, Route} from "react-router-dom";
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ExploreClubs from "../pages/public/ExploreClubs";
import Events from "../pages/public/Events";
import PublicLayout from "../components/layout/PublicLayout";
import ClubDetails from "../pages/public/ClubDetails";
import EventDetails from "../pages/public/EventDetails";
import CreativeShowcase from "../pages/public/CreativeShowcase";
import Contact from "../pages/public/Contact";

const AppRoutes=()=>{
    return(
        <Routes>
            <Route element={<PublicLayout/>}>
                <Route path="/" element={<Home />}/>
                <Route path="/about" element={<About />}/>
                <Route path="/clubs" element={<ExploreClubs />}/>
                <Route path="/clubs/:id" element={<ClubDetails/>}/>
                <Route path="/events" element={<Events />}/>
                <Route path="/events/:id" element={<EventDetails/>}/>
                <Route path="/showcase" element={<CreativeShowcase/>} />
                <Route path="/contact" element={<Contact/>} />

            </Route>

            <Route path="/login" element={<Login />}/>
            <Route path="/register" element={<Register />}/>
        </Routes>


    )
}

export default AppRoutes;


