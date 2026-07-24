import './About'
import { Link } from 'react-router-dom'
import img1 from '../assets/gallery1.png'
import img2 from '../assets/gallery2.png'
import img3 from '../assets/gallery3.png'
import img4 from '../assets/gallery4.png'
import news1 from '../assets/News1.png'
import news2 from '../assets/News2.png'
import {MoveRight} from 'lucide-react'

export default function Gallery() {
    return (
        <section id="gallery" className="scroll-mt-4 p-6 sm:p-8 md:p-12 lg:p-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-6">
            <div>
            <div>
                <h2 className='text-[#D89B1D] text-sm font-bold'>GALLERY</h2>
                <h1 className='text-2xl font-semibold text-[#1A2238] mb-3'>Life at Sovop</h1>
            </div>
            <div className='grid grid-cols-2 gap-2 sm:grid-cols-4'>
                <div>
                    <img src={img1} alt="image1" className='w-full h-32 sm:h-36 rounded-2xl object-cover' />
                </div>
                <div>
                    <img src={img2} alt="image2" className='w-full h-32 sm:h-36 rounded-2xl object-cover' />
                </div>
                <div>
                    <img src={img3} alt="image3" className='w-full h-32 sm:h-36 rounded-2xl object-cover'/>
                </div>
                <div>
                    <img src={img4} alt="image4" className='w-full h-32 sm:h-36 rounded-2xl object-cover' />
                </div> 
            </div>
            <div>
                <Link to="/gallery" className='flex items-center text-xs mt-9 font-semibold text-[#071B3A]'>View More Photos &rarr; </Link>
            </div>
            </div>
            <div className='border-t border-gray-200 pt-8 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0'>
                <h3 className='text-[#D89B1D] text-sm font-bold'>LATEST NEWS AND EVENTS</h3>
                <div className=''>
                    <div className='flex flex-col sm:flex-row mb-5 mt-3'>
                        <img src={news1} alt="News Image" className='w-full h-44 sm:w-24 sm:h-24 object-cover rounded-lg' />
                        <div className='ml-3'>
                        <p className='text-xs text-[#5B6574]'>May 10, 2024</p>
                        <h4 className='text-lg font-semibold'>Annual Speech and Prize Giving Day</h4>
                        <p className='text-xs'>Celebrating the outstanding achievements of our students while recognizing excellence in academics, leadership, sports, and character.</p>
                        </div>
                    </div>
                    <div className='flex flex-col sm:flex-row'>
                        <img src={news2} alt="News Image" className='w-full h-44 sm:w-24 sm:h-24 object-cover rounded-lg'/>
                        <div className='ml-3'>
                        <p className='text-xs text-[#5B6574]'>April 25, 2024</p>
                        <h4 className='text-lg font-semibold'>Science Fair Highlights</h4>
                        <p className='text-xs'>Our students showcased creativity, innovation, and practical problem-solving skills through exciting science projects and experiments.</p>
                        </div>
                    </div>
                </div>
                <div>
                    <Link to="/news" className='flex items-center mt-10 text-xs font-semibold text-[#071B3A]'>View All News &rarr;</Link>
                </div>
            </div>
            </div>
            <div className='flex flex-col justify-center items-center gap-5 bg-[#D89B1D] text-amber-50 p-6 rounded-lg shadow mt-8 md:flex-row md:justify-between md:px-10'>
                <div className='text-center text-[#071B3A]'>
                    <h1 className='text-lg font-semibold'>Ready to give your child the best start?</h1>
                    <h3>Join the Sovop family today and watch them thrive.</h3>
                </div>
                <div className="w-full md:w-auto"><Link to="/admissions" className='flex items-center justify-center gap-3 bg-[#071B3A] text-amber-50 px-4 py-3 rounded text-sm font-semibold'>Start Admission Process <MoveRight size={13} /></Link></div>
            </div>
        </section>
    )
}
