import {Routes, Route} from "react-router-dom";
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Clubs from "../pages/public/Clubs";
import Events from "../pages/public/Events";
import PublicLayout from "../components/layout/PublicLayout";

const AppRoutes=()=>{
    return(
        <Routes>
            <Route element={<PublicLayout/>}>
                <Route path="/" element={<Home />}/>
                <Route path="/about" element={<About />}/>
                <Route path="/clubs" element={<Clubs />}/>
                <Route path="/events" element={<Events />}/>
            </Route>

            <Route path="/login" element={<Login />}/>
            <Route path="/register" element={<Register />}/>
        </Routes>


    )
}

export default AppRoutes;


