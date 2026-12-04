import {Link,NavLink} from "react-router-dom";

function Navbar(){
    const navLinkClass= ({isActive}) =>
         isActive 
    ? "text-orange-600 font-semibold":"text-gray-600 hover:text-orange-600 transition" ;

    return(
        <nav className="bg-white border-b border-gray-100 " >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-orange-600">
                  rongtuli<span className="text-gray-800">.</span>
                </Link>

                <div className="flex items-center gap-8">
                    <NavLink to="/" className={navLinkClass}>
                      Home
                    </NavLink>
                    <NavLink to="/about" className={navLinkClass}>
                      About
                    </NavLink>
                    <NavLink to="/clubs" className={navLinkClass}>
                      Clubs
                    </NavLink>
                    <NavLink to="/events" className={navLinkClass}>
                      Events
                    </NavLink>
                </div>

                <div className="flex items-center gap-3">

                    <Link to="/login" className="text-gray-700 font-medium hover:text-orange-600">
                      Login
                    </Link>

                    <Link to="/register" className="bg-orange-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-orange-700 transition">
                      Join Communicty
                    </Link>

                </div>
            </div>
        </nav>
    );
     
}

export default Navbar;