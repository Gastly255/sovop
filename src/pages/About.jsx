import Header from "../components/Header";
import Footer from "../components/Footer";

import aboutHero from "../assets/hero-students.png";
import aboutImage from "../assets/AboutImage.png";

export default function About() {
  return (
    <>
      <Header />

      {/* ==========================================
                    Hero Section
      ========================================== */}

      <section className="bg-gradient-to-br from-[#071B3A] via-[#0A254D] to-[#071B3A] py-32">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 items-center gap-20">

            <div>

              <p className="uppercase tracking-[5px] text-[#F4B400] font-semibold">
                ABOUT US
              </p>

              <h1 className="text-6xl lg:text-7xl font-bold text-white mt-6 leading-tight">
                Inspiring Young Minds,
                Building Future Leaders
              </h1>

              <p className="text-gray-300 text-lg leading-8 mt-8 max-w-xl">
                At Sovop International School, we are committed to
                providing an outstanding learning environment where
                students are encouraged to achieve academic excellence,
                develop strong character and become confident global
                citizens.
              </p>

            </div>

            <div>

              <img
                src={aboutHero}
                alt="Students Learning"
                className="rounded-3xl shadow-2xl w-full h-[550px] object-cover"
              />

            </div>

          </div>

        </div>

      </section>

      {/* ==========================================
                    Our Story
      ========================================== */}

      <section className="py-28 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-20 items-center">

            <div>

              <img
                src={aboutImage}
                alt="Our School"
                className="rounded-3xl w-full h-[600px] object-cover shadow-xl"
              />

            </div>

            <div>

              <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
                Our Story
              </p>

              <h2 className="text-5xl font-bold text-[#1A2238] mt-5 leading-tight">
                A Tradition of Excellence in Education
              </h2>

              <p className="text-gray-600 text-lg leading-8 mt-8">

                Sovop International School was established with the
                vision of providing high-quality education in a caring,
                inclusive and inspiring environment. From our earliest
                years, we have remained committed to helping every child
                discover their talents, develop confidence and reach
                their full potential.

              </p>

              <p className="text-gray-600 text-lg leading-8 mt-6">

                Through experienced teachers, innovative teaching
                methods and a supportive school community, we prepare
                students with the knowledge, skills and values they need
                to succeed in higher education and in life.

              </p>

              <div className="grid grid-cols-2 gap-8 mt-12">

                <div>

                  <h3 className="text-5xl font-bold text-[#F4B400]">
                    20+
                  </h3>

                  <p className="text-gray-700 mt-3 font-medium">
                    Years of Excellence
                  </p>

                </div>

                <div>

                  <h3 className="text-5xl font-bold text-[#F4B400]">
                    1,500+
                  </h3>

                  <p className="text-gray-700 mt-3 font-medium">
                    Successful Students
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}