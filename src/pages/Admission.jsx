import Header from "../components/Header";
import { MoveRight } from "lucide-react";
import heroImage from "../assets/hero-students.png"; // Replace with your hero image
import {
    BookOpen,
    Users,
    ShieldCheck,
    Trophy,
} from "lucide-react";
import Footer from "../components/Footer";

export default function Admissions() {
    return (
        <>
        <div className=''>
            <Header />

            {/* Hero Section */}
            <section className="bg-[#071B3A] p-6">
                <div className="max-w-7xl mx-auto grid grid-cols-2 items-center min-h-[620px]">

                    {/* Left */}
                    <div className="text-white">

                        <p className="uppercase tracking-widest text-[#F4B400] font-semibold mb-5">
                            Admissions
                        </p>

                        <h1 className="text-6xl font-bold leading-tight">
                            Join the <br />
                            Sovop Family
                        </h1>

                        <p className="mt-8 text-xl text-gray-300 leading-9 w-[520px]">
                            We welcome students who are eager to learn,
                            grow and make a difference.
                        </p>

                        <div className="flex gap-5 mt-10">

                            <button className="flex items-center gap-3 bg-[#F4B400] text-[#071B3A] px-7 py-4 rounded-lg font-semibold hover:bg-[#E2A300] transition">
                                Apply for Admission
                                <MoveRight size={20} />
                            </button>

                            <button className="border border-white text-white px-7 py-4 rounded-lg hover:bg-white hover:text-[#071B3A] transition">
                                Learn More About Us
                            </button>

                        </div>

                    </div>

                    {/* Right */}
                    <div className="flex justify-end">

                        <img
                            src={heroImage}
                            alt="Students"
                            className="w-[700px] h-[520px] object-cover rounded-xl"
                        />

                    </div>

                </div>
            </section>
            
            {/* Why Choose Us */}



<section className="py-24 px-12 bg-white">

    <div className="max-w-7xl mx-auto">

        <div className="text-center">

            <p className="uppercase tracking-widest text-[#F4B400] font-semibold">
                Why Choose Us
            </p>

            <h2 className="text-5xl font-bold text-[#1A2238] mt-3">
                A Place to Learn and Thrive
            </h2>

        </div>

        <div className="grid grid-cols-4 gap-8 mt-16">

            {/* Card 1 */}

            <div className="border border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition">

                <div className="w-20 h-20 rounded-full bg-[#FFF8E7] flex items-center justify-center mx-auto">
                    <BookOpen size={36} className="text-[#F4B400]" />
                </div>

                <h3 className="text-2xl font-semibold text-[#1A2238] mt-8">
                    Quality Education
                </h3>

                <p className="text-[#5B6574] mt-4 leading-8">
                    We provide a world-class education that prepares students for the future.
                </p>

            </div>

            {/* Card 2 */}

            <div className="border border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition">

                <div className="w-20 h-20 rounded-full bg-[#FFF8E7] flex items-center justify-center mx-auto">
                    <Users size={36} className="text-[#F4B400]" />
                </div>

                <h3 className="text-2xl font-semibold text-[#1A2238] mt-8">
                    Holistic Development
                </h3>

                <p className="text-[#5B6574] mt-4 leading-8">
                    We nurture academic, social and emotional growth in a supportive environment.
                </p>

            </div>

            {/* Card 3 */}

            <div className="border border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition">

                <div className="w-20 h-20 rounded-full bg-[#FFF8E7] flex items-center justify-center mx-auto">
                    <ShieldCheck size={36} className="text-[#F4B400]" />
                </div>

                <h3 className="text-2xl font-semibold text-[#1A2238] mt-8">
                    Safe & Supportive
                </h3>

                <p className="text-[#5B6574] mt-4 leading-8">
                    Our students learn in a safe, caring and inclusive community.
                </p>

            </div>

            {/* Card 4 */}

            <div className="border border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition">

                <div className="w-20 h-20 rounded-full bg-[#FFF8E7] flex items-center justify-center mx-auto">
                    <Trophy size={36} className="text-[#F4B400]" />
                </div>

                <h3 className="text-2xl font-semibold text-[#1A2238] mt-8">
                    Excellence in All
                </h3>

                <p className="text-[#5B6574] mt-4 leading-8">
                    We inspire students to strive for excellence in everything they do.
                </p>

            </div>

        </div>

    </div>

</section>

{/* Admissions Process */}

<section className="py-24 px-12 bg-[#FAFBFC]">

    <div className="max-w-7xl mx-auto">

        <div className="text-center">

            <p className="uppercase tracking-widest text-[#F4B400] font-semibold">
                Admissions Process
            </p>

            <h2 className="text-5xl font-bold text-[#1A2238] mt-3">
                Simple Steps to Get Started
            </h2>

        </div>

        <div className="grid grid-cols-4 gap-10 mt-20">

            {/* Step 1 */}

            <div className="text-center relative">

                <div className="w-14 h-14 rounded-full bg-[#071B3A] text-white flex items-center justify-center mx-auto text-xl font-semibold">
                    1
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-[#1A2238]">
                    Inquiry
                </h3>

                <p className="mt-4 text-[#5B6574] leading-8">
                    Submit an inquiry form or contact our admissions team.
                </p>

            </div>

            {/* Step 2 */}

            <div className="text-center relative">

                <div className="w-14 h-14 rounded-full bg-[#071B3A] text-white flex items-center justify-center mx-auto text-xl font-semibold">
                    2
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-[#1A2238]">
                    Application
                </h3>

                <p className="mt-4 text-[#5B6574] leading-8">
                    Complete the application form and submit the required documents.
                </p>

            </div>

            {/* Step 3 */}

            <div className="text-center relative">

                <div className="w-14 h-14 rounded-full bg-[#071B3A] text-white flex items-center justify-center mx-auto text-xl font-semibold">
                    3
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-[#1A2238]">
                    Assessment
                </h3>

                <p className="mt-4 text-[#5B6574] leading-8">
                    Students may be invited for an assessment or interaction session.
                </p>

            </div>

            {/* Step 4 */}

            <div className="text-center relative">

                <div className="w-14 h-14 rounded-full bg-[#071B3A] text-white flex items-center justify-center mx-auto text-xl font-semibold">
                    4
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-[#1A2238]">
                    Admission
                </h3>

                <p className="mt-4 text-[#5B6574] leading-8">
                    Receive admission confirmation and prepare for resumption.
                </p>

            </div>

        </div>

    </div>

</section>

{/* Application Form & Required Documents */}

<section className="py-24 px-12 bg-white">

    <div className="max-w-7xl mx-auto grid grid-cols-1 gap-12">

        {/* Left - Application Form */}

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-10">

            <p className="uppercase tracking-widest text-[#F4B400] font-semibold">
                Apply Now
            </p>

            <h2 className="text-4xl font-bold text-[#1A2238] mt-2">
                Admission Application
            </h2>

            <form className="mt-10 space-y-6">

                <input
                    type="text"
                    placeholder="Student Full Name"
                    className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
                />

                <input
                    type="email"
                    placeholder="Parent Email"
                    className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
                />

                <select className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]">

                    <option>Select Programme</option>

                    <option>Nursery</option>

                    <option>Primary</option>

                    <option>Secondary</option>

                </select>

                <textarea
                    rows="5"
                    placeholder="Additional Information"
                    className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none resize-none focus:border-[#F4B400]"
                ></textarea>

                <button className="bg-[#F4B400] text-[#071B3A] hover:bg-[#E2A300] px-8 py-4 rounded-lg font-semibold transition">
                    Submit Application
                </button>

            </form>

        </div>
        </div>
</section>

{/* Footer */}

<Footer />
</div>
        </>
    );
}