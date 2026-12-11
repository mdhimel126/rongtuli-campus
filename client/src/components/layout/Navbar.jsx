import {Link,NavLink} from "react-router-dom";

function Navbar(){
    const navLinkClass= ({isActive}) =>
         isActive 
    ? "text-amber-600 font-semibold":"text-gray-600 hover:text-amber-600 transition" ;

    return(
        <nav className="bg-white border-b border-gray-100 " >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-amber-700">Rongtuli</Link>

                <div className="flex items-center gap-8">
                    <NavLink to="/" className={navLinkClass}>Home</NavLink>
                    <NavLink to="/about" className={navLinkClass}>About</NavLink>
                    <NavLink to="/clubs" className={navLinkClass}>Clubs</NavLink>
                    <NavLink to="/events" className={navLinkClass}>Events</NavLink>
                    <NavLink to="/showcase" className={navLinkClass}>Showcase</NavLink>
                    <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
                    
                </div>

                <div className="flex items-center gap-3">

                    <Link to="/login" className="text-gray-700 font-medium hover:text-orange-600">
                      Login
                    </Link>

                    <Link to="/register" className="text-blue-500 border-1 px-5 py-2.5 rounded-full font-medium hover:bg-[#f7f9fa] transition">
                      Join Community
                    </Link>

                </div>
            </div>
        </nav>
    );
     
}

export default Navbar;