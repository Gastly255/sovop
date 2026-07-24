import '../App.css'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { FaFacebook, FaWhatsapp, FaInstagram} from 'react-icons/fa';
import {MapPinCheckInside, Phone, Mail, Clock} from 'lucide-react'

export default function Footer() {
    return (
        <footer id="contact" className="scroll-mt-4 bg-[#071B3A] text-white py-10 px-5 sm:px-8">
            <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_2fr] lg:gap-8'>
                <div>
                    <div className='flex gap-3'>
                    <img src={logo} alt="logo" className='w-9 h-12' />
                    <div>
                        <h1 className='text-2xl font-bold'>SOVOP</h1>
                        <h2>INTERNATIONAL SCHOOL</h2>
                    </div>
                    </div>
                    <div>
                        <h4 className='text-xs font-semibold mt-4'>Raising future leaders through quality education, strong moral values, innovation, and a supportive learning environment where every child can thrive.</h4>
                    </div>
                    <div className='flex gap-6 mt-4'>
                        <a
                            href="https://www.facebook.com/ojoneshaibu2015"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open our Facebook page in a new tab"
                        >
                            <FaFacebook size={20} />
                        </a>
                        <a
                            href="https://api.whatsapp.com/send?phone=%2B2348077790415&token=eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEyNSJ9.eyJleHAiOjE3ODQ5NDc2ODYsInBob25lIjoiKzIzNDgwNzc3OTA0MTUiLCJjb250ZXh0IjoiQWZnSTNyeGZScEM0Z0doQmhla0lIcHN1WjVXMERmdGY5Zm12TjdhckRZbV9DZXN1N3hvbDg1dmtMRk1kOXBydzFyTEVWN1hMZm81Y0pqNjJRQkpCOXVGb0xVUkRxNDRRNi1yeEdDWUZOekJHaWpUeWZwTUFSS1RsY2VpRnRIUmVqbUo4Z3lqWDk1ZFI1elZ5WUhta0ZtNUFQZyIsInNvdXJjZSI6IkZCX1BhZ2UiLCJhcHAiOiJmYWNlYm9vayIsImVudHJ5X3BvaW50IjoicGFnZV9jdGEifQ.wjklD2V1OLMHex_2C-01h_EOJRrcJCVN9cwW7UKAJTSoojTe2b8YhwNIXKenomYJiMecZXCpwwt923lU1LLcGQ&fbclid=IwY2xjawTPsgtwZG9mAWV4dG4DYWVtAjEwAGJyaWQRMWpMMHk3a1RNY2pVTTg3RnNzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEe8Mkte49F3NwRqRK5vc1R2gCaoI12wrNFQpYKQ3r-6qtO0rcrTtUnjScktM4_aem_N1wd9eR-fqB70yBPWVr88Q"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Chat with us on WhatsApp in a new tab"
                        >
                            <FaWhatsapp size={20} />
                        </a>
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open our Instagram page in a new tab"
                        >
                            <FaInstagram size={20} />
                        </a>
                    </div>
                    <div>

                    </div>
                </div>
                <div className='lg:pl-4'>
                    <div>
                        <h1 className='text-lg font-semibold'>Quick Links</h1>
                    </div>
                    <div className='text-xs mt-2 '>
                        <ul className='flex flex-col gap-2'>
                            <li>
    <Link to="/#home" className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Home
    </Link>
  </li>

  <li>
    <Link to="/#about" className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      About Us
    </Link>
  </li>

  <li>
    <Link to="/#programs" className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Academics
    </Link>
  </li>

  <li>
    <Link to="/#gallery" className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Gallery
    </Link>
  </li>

  <li>
    <Link to="/#contact" className="border-b-2 border-transparent px-1 py-1 hover:text-[#F4B400] hover:border-[#F4B400]">
      Contact
    </Link>
  </li>
                        </ul>
                    </div>
                </div>
                <div className='flex flex-col border-t border-[#f3f4f63c] pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 lg:pl-4 lg:pr-4'>
                    <div>
                        <h1 className='text-lg font-semibold'>Contact Us</h1>
                    </div>
                    <div className='text-xs mt-2 flex flex-col gap-4'>
                        <p className='flex gap-2'><MapPinCheckInside size={15} /> 123 Education Street, Learning City</p>
                        <p className='flex gap-2'><Phone size={15}/> (123) 456-7890</p>
                        <p className='flex gap-2'><Mail size={15}/> info@sovopinternational.com</p>
                        <p className='flex gap-2'><Clock size={15}/> Mon-Fri: 8:00 AM - 3:00 PM</p>
                    </div>
                </div>
                <div className='flex flex-col border-t border-[#f3f4f63c] pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 lg:pl-4'>
                    <div>
                        <h1 className='text-lg font-semibold'>Newsletter</h1>
                    </div>
                    <div>
                        <p className='text-xs mt-2'>Subscribe to our newsletter for the latest updates, events, and news from Sovop International School.</p>
                        <div className='flex flex-col gap-2 mt-5 rounded sm:flex-row'>
                            <input className='min-w-0 w-full bg-white text-gray-700 text-sm px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D89B1D] focus:border-transparent' type="email" placeholder="Enter your email" />
                            <button type="button" className='bg-[#D89B1D] text-[#1A2238] px-4 py-2 rounded'>Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex flex-col gap-4 mt-4 border-t border-[#f3f4f63c] justify-between pt-3 text-xs md:flex-row md:items-center'>
                <p>Copyright &copy; 2023 Sovop International School. All rights reserved.</p>
                <div className='flex flex-wrap gap-4'>
                    <p>Privacy Policy</p>
                    <p className='border-l border-white/20 pl-4'>Terms & Conditions</p>
                </div>
            </div>
        </footer>
    )
}
