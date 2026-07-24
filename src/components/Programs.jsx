
import {GraduationCap, UsersRound, BookOpenText, Trophy, MoveRight} from 'lucide-react'
import { Link } from 'react-router-dom'
import nursery from '../assets/Nursery.png'
import primary from '../assets/Primary.png'
import secondary from '../assets/Secondary.png'

export default function Programs() {
    return (
        <section id="programs" className="scroll-mt-4 px-6 py-12 sm:px-8 md:p-12 lg:p-10">
            <div>
            <div className="text-center mb-10">
                <h2 className="text-[#D89B1D] text-sm font-bold">Our Programs</h2>
                <h1 className='text-2xl font-semibold text-[#1A2238]'>Program for Every Stage</h1>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row bg-white p-4 rounded-lg shadow">
                    <img src={nursery} alt="Nursery" className="w-full h-52 sm:w-48 sm:h-48 lg:w-full xl:w-48 object-cover rounded-md shrink-0" />
                    <div className="mt-4 sm:mt-0 sm:ml-4 lg:mt-4 lg:ml-0 xl:mt-0 xl:ml-4">
                        <h2 className='text-sm font-semibold text-[#1A2238]'>Nursery</h2>
                        <p className='text-xs font-semibold text-[#5B6574]'>A warm and stimulating environment where young learners begin their educational journey through play, creativity, exploration, and care.</p>
                        <Link to="/academics/nursery" className='flex items-center justify-center gap-2 mt-2'>Learn More <MoveRight size={13} /></Link>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row bg-white p-4 rounded-lg shadow">
                    <img src={primary} alt="Primary" className="w-full h-52 sm:w-48 sm:h-48 lg:w-full xl:w-48 object-cover rounded-md shrink-0" />
                    <div className="mt-4 sm:mt-0 sm:ml-4 lg:mt-4 lg:ml-0 xl:mt-0 xl:ml-4">
                        <h2 className='text-sm font-semibold text-[#1A2238]'>Primary</h2>
                        <p className='text-xs font-semibold text-[#5B6574]'>Building strong academic foundations while encouraging curiosity, confidence, communication, and leadership.</p>
                        <Link to="/academics/primary" className='flex items-center justify-center gap-2 mt-2'>Learn More <MoveRight size={13} /></Link>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row bg-white p-4 rounded-lg shadow">
                    <img src={secondary} alt="Secondary" className="w-full h-52 sm:w-48 sm:h-48 lg:w-full xl:w-48 object-cover rounded-md shrink-0" />
                    <div className="mt-4 sm:mt-0 sm:ml-4 lg:mt-4 lg:ml-0 xl:mt-0 xl:ml-4">
                    <h2 className='text-sm font-semibold text-[#1A2238]'>Secondary</h2>
                    <p className='text-xs font-semibold text-[#5B6574]'>Preparing students for higher education and future careers through academic excellence, innovation, and practical learning.</p>
                    <Link to="/academics/secondary" className='flex items-center justify-center gap-2 mt-2'>Learn More <MoveRight size={13} /></Link>
                    </div>
                </div>
            </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 bg-[#1A2238] p-5 sm:p-6 text-white rounded-lg">
                <div className="flex gap-4 items-center">
                    <GraduationCap className='text-[#D89B1D] '/>
                    <div> 
                    <h1 className='text-3xl font-semibold'>350+</h1>
                    <p className='text-xs font-semibold text-[#5B6574]'>Students Enrolled</p>
                    </div>
                </div>
                <div className="flex gap-4 items-center border-t-2 sm:border-l-2 sm:border-t-0 border-gray-300 pt-4 sm:pt-0 sm:pl-4">
                    <UsersRound className='text-[#D89B1D] '/>
                    <div>
                    <h1 className='text-3xl font-semibold'>25+</h1>
                    <p className='text-xs font-semibold text-[#5B6574]'>Qualified Teachers</p>
                    </div>
                </div>
                <div className="flex gap-4 items-center border-t-2 lg:border-l-2 lg:border-t-0 border-gray-300 pt-4 lg:pt-0 lg:pl-4">
                    <BookOpenText className='text-[#D89B1D] '/>
                    <div>
                    <h1 className='text-3xl font-semibold'>15+</h1>
                    <p className='text-xs font-semibold text-[#5B6574]'>Subject Offered</p>
                    </div>
                </div>
                <div className="flex gap-4 items-center border-t-2 sm:border-l-2 sm:border-t-0 border-gray-300 pt-4 sm:pt-0 sm:pl-4">
                    <Trophy className='text-[#D89B1D] '/>
                    <div>
                    <h1 className='text-3xl font-semibold'>100%</h1>
                    <p className='text-xs font-semibold text-[#5B6574]'>Commitment to Excellence</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
