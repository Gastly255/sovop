import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    return (
        <header id="home" className="relative z-40 flex flex-wrap justify-between items-center px-4 py-3 md:px-6 bg-[#071B3A] text-amber-50">
            <div className="flex items-center space-x-4">
                <img className="w-8 h-10 md:w-9 md:h-12 object-contain" src={logo} alt="SOVOP International School logo" />
                <div className="flex flex-col">
                    <h1 className="text-xl md:text-2xl font-bold leading-none">SOVOP</h1>
                    <h2 className="text-[10px] sm:text-xs md:text-sm">INTERNATIONAL SCHOOL</h2>
                </div>
            </div>
            <button
                type="button"
                className="p-2 lg:hidden"
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
            >
                {menuOpen ? <X /> : <Menu />}
            </button>
            <div className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-5 bg-[#071B3A] px-6 py-6 shadow-xl lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-10 lg:bg-transparent lg:p-0 lg:shadow-none`}>
                <nav>
                    <ul className="flex flex-col gap-4 list-none text-sm lg:flex-row lg:gap-8">
                        
  <li>
    <Link to="/#home" onClick={closeMenu} className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Home
    </Link>
  </li>

  <li>
    <Link to="/#about" onClick={closeMenu} className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      About Us
    </Link>
  </li>

  <li>
    <Link to="/#programs" onClick={closeMenu} className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Academics
    </Link>
  </li>

  <li>
    <Link to="/#gallery" onClick={closeMenu} className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Gallery
    </Link>
  </li>

  <li>
    <Link to="/#contact" onClick={closeMenu} className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Contact
    </Link>
  </li>
</ul>
                    
                </nav>
                <Link to="/admissions" onClick={closeMenu} className="w-fit bg-[#F4B400] text-[#071B3A] hover:bg-[#E2A300] px-4 py-2 rounded text-sm font-semibold">Apply Now</Link>
            </div>
        </header>
    )
}
