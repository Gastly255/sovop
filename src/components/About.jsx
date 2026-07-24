
import { Users, ShieldCheck, BookOpen, Globe } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section id="about" className="scroll-mt-4 grid grid-cols-1 gap-10 p-6 sm:p-8 md:p-12 lg:grid-cols-[1.3fr_3fr] lg:p-20 bg-[#F4F4F4]">
      <div className="col-span-1">
        <p className="text-[#D89B1D] text-sm font-bold">ABOUT SOVOP</p>
        <h1 className="text-2xl font-semibold text-[#1A2238] mb-3">
          Excellence in Education <br /> and Character
        </h1>
        <p className="text-xs font-semibold text-[#5B6574] mb-3">
          Sovop International School is committed <br /> to delivering quality
          education that inspires excellence, <br /> creativity, discipline, and
          leadership. Our dedicated teachers, modern learning environment, and
          student-centered approach ensure every child develops the knowledge,
          confidence, and values needed to succeed in an ever-changing
          world.{" "}
        </p>
        <div>
          <Link
            to="/about"
            className="bg-[#071B3A] p-3 text-white text-xs inline-block rounded-2xl"
          >
            Learn More About Us
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        <div className="border-t-2 sm:border-l-2 sm:border-t-0 border-gray-200 gap-4 p-5 place-items-center">
          <Users className="text-[#D89B1D] " />
          <h2 className="text-sm font-bold text-[#1A2238] mt-3">
            Qualified Teachers
          </h2>
          <p className="text-xs font-semibold text-[#5B6574] text-center mt-4">
            Experienced and passionate educators committed to helping every
            student reach their full potential.
          </p>
        </div>
        <div className="border-t-2 sm:border-l-2 sm:border-t-0 border-gray-200 gap-4 p-5 place-items-center">
          <ShieldCheck className="text-[#D89B1D] " />
          <h2 className="text-sm font-bold text-[#1A2238] mt-3">
            Safe Environment
          </h2>
          <p className="text-xs font-semibold text-[#5B6574] text-center mt-4">
            A secure, caring, and inclusive school where students feel valued,
            respected, and protected every day.
          </p>
        </div>
        <div className="border-t-2 sm:border-l-2 sm:border-t-0 border-gray-200 gap-4 p-5 place-items-center">
          <BookOpen className="text-[#D89B1D] " />
          <h2 className="text-sm font-bold text-[#1A2238] mt-3">
            Holistic Development
          </h2>
          <p className="text-xs font-semibold text-[#5B6574] text-center mt-4">
            We nurture academic excellence while developing character,
            leadership, creativity, confidence, and life skills.
          </p>
        </div>
        <div className="border-t-2 sm:border-l-2 sm:border-t-0 border-gray-200 gap-4 p-5 place-items-center">
          <Globe className="text-[#D89B1D] " />
          <h2 className="text-sm font-bold text-[#1A2238] mt-3">
            Global Perspective
          </h2>
          <p className="text-xs font-semibold text-[#5B6574] text-center mt-4">
            Preparing students with the knowledge, values, and critical thinking
            skills needed to thrive anywhere in the world.
          </p>
        </div>
      </div>
    </section>
  );
}
