
import { MoveRight, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
    return (
        <section className="min-h-[calc(100svh-64px)] flex flex-col justify-center items-start bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5),rgba(0,0,0,0.8)),url('/src/assets/Hero1.png')] bg-cover bg-center bg-no-repeat text-amber-50 px-5 py-16 sm:px-8 md:px-12 lg:px-20">
            <div>
                <h3 className='flex items-center text-sm sm:text-base text-[#F4B400]'><Minus className="shrink-0"/>Welcome to SOVOP international school</h3>
                <h1 className='text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight'>Nuturing Minds. <br />
                    Building Futures. 
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-6 sm:text-base sm:leading-7">We provide a safe, supportive, and inspiring learning environment where every child is empowered to grow academically, morally, socially, and creatively. At Sovop International School, we prepare students to become confident leaders and responsible global citizens.</p>
            </div>
            <div className="flex w-full flex-col items-stretch gap-4 mt-6 sm:w-auto sm:flex-row sm:items-start">
                <Link to="/#about" className="bg-[#F4B400] text-[#071B3A] hover:bg-[#E2A300] px-4 py-2 rounded text-sm font-semibold flex items-center gap-2">Discover Our School <MoveRight size={16} /></Link>
                <Link to="/admissions" className="bg-transparent border border-amber-50 text-amber-50 hover:bg-[#F4B400] hover:text-[#071B3A] px-4 py-2 rounded text-sm font-semibold">Apply for Admission</Link>
            </div>
        </section>
    )
}
