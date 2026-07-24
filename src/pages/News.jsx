import Header from "../components/Header";
import Footer from "../components/Footer";


import news4 from "../assets/News4.png";
import news1 from "../assets/News1.png";
import news2 from "../assets/News2.png";
import news3 from "../assets/News3.png";




export default function News() {
  return (
    <>
      <Header />

      {/* ======================================================
                        Hero Section
      ====================================================== */}

      <section className="bg-gradient-to-br from-[#071B3A] via-[#0A254D] to-[#071B3A] py-16 sm:py-20 lg:py-32">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[6px] text-[#F4B400] font-semibold">
            NEWS & EVENTS
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mt-6 leading-tight">
            Discover What's Happening <br />
            At Sovop International School
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-300 leading-8">
            Explore the latest achievements, academic milestones,
            sporting successes, cultural celebrations and memorable
            moments that shape life at Sovop International School.
          </p>

        </div>

      </section>

      {/* ======================================================
                    Featured Story
      ====================================================== */}

      <section className="py-16 sm:py-20 lg:py-28 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            {/* Image */}

            <div className="overflow-hidden rounded-3xl shadow-xl">

              <img
                src={news4}
                alt="Prize Giving Ceremony"
                className="w-full h-72 sm:h-[440px] lg:h-[620px] object-cover hover:scale-105 transition duration-700"
              />

            </div>

            {/* Content */}

            <div>

              <span className="inline-block bg-[#F4B400]/20 text-[#071B3A] px-5 py-2 rounded-full font-semibold">

                FEATURED STORY

              </span>

              <p className="mt-8 text-[#F4B400] font-semibold uppercase tracking-widest">

                18 July 2026

              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2238] leading-tight mt-4">

                Celebrating Excellence at Our Annual Prize Giving Ceremony

              </h2>

              <p className="text-gray-600 leading-8 text-lg mt-8">

                Sovop International School proudly celebrated another
                remarkable academic year during its Annual Prize Giving
                Ceremony. Students who demonstrated exceptional
                performance in academics, leadership, sports and
                extracurricular activities were recognised for their
                dedication and hard work.

              </p>

              <p className="text-gray-600 leading-8 text-lg mt-6">

                Parents, staff and distinguished guests gathered to
                celebrate the achievements of our learners while
                encouraging every student to continue striving for
                excellence. The event reflected the school's commitment
                to developing confident, responsible and future-ready
                leaders.

              </p>

              {/* Quote */}

              <div className="mt-10 border-l-4 border-[#F4B400] pl-6">

                <p className="italic text-xl text-[#1A2238] leading-8">

                  "Every achievement begins with the courage to learn,
                  the determination to grow and the confidence to dream."

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>
      {/* ======================================================
                    Latest News
====================================================== */}

<section className="py-16 sm:py-20 lg:py-28 bg-[#F8FAFC]">

    <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10 sm:mb-16">

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
                Latest Updates
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2238] mt-4">
                News Around Our School
            </h2>

            <p className="max-w-3xl mx-auto text-gray-600 mt-6 text-lg leading-8">
                From academic accomplishments to exciting extracurricular
                activities, discover the moments that make our school
                community vibrant and inspiring.
            </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">

            {/* Card 1 */}

            <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500">

                <img
                    src={news1}
                    alt=""
                    className="w-full h-72 object-cover hover:scale-105 transition duration-700"
                />

                <div className="p-8">

                    <span className="text-[#F4B400] font-semibold uppercase text-sm tracking-wider">
                        12 July 2026
                    </span>

                    <h3 className="text-2xl font-bold text-[#1A2238] mt-4 leading-snug">
                        Annual Sports Competition Ends on a High Note
                    </h3>

                    <p className="text-gray-600 mt-5 leading-8">
                        Students demonstrated determination,
                        discipline and outstanding teamwork during
                        this year's exciting inter-house sports
                        competition, creating unforgettable memories
                        for everyone involved.
                    </p>

                </div>

            </div>

            {/* Card 2 */}

            <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500">

                <img
                    src={news2}
                    alt=""
                    className="w-full h-72 object-cover hover:scale-105 transition duration-700"
                />

                <div className="p-8">

                    <span className="text-[#F4B400] font-semibold uppercase text-sm tracking-wider">
                        18 July 2026
                    </span>

                    <h3 className="text-2xl font-bold text-[#1A2238] mt-4 leading-snug">
                        Young Innovators Shine at the Science Fair
                    </h3>

                    <p className="text-gray-600 mt-5 leading-8">
                        Creative inventions and scientific projects
                        showcased the curiosity, innovation and
                        problem-solving skills of our talented students.
                    </p>

                </div>

            </div>

            {/* Card 3 */}

            <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500">

                <img
                    src={news3}
                    alt=""
                    className="w-full h-72 object-cover hover:scale-105 transition duration-700"
                />

                <div className="p-8">

                    <span className="text-[#F4B400] font-semibold uppercase text-sm tracking-wider">
                        24 July 2026
                    </span>

                    <h3 className="text-2xl font-bold text-[#1A2238] mt-4 leading-snug">
                        Cultural Day Brings Our Diverse Community Together
                    </h3>

                    <p className="text-gray-600 mt-5 leading-8">
                        Music, dance, traditional attire and cultural
                        exhibitions celebrated the diversity that makes
                        our school community unique.
                    </p>

                </div>

            </div>

        </div>

    </div>

</section>

{/* ======================================================
                    Upcoming Events
====================================================== */}

<section className="py-16 sm:py-20 lg:py-28 bg-white">

    <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
                Save The Dates
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2238] mt-4">
                Upcoming Events
            </h2>

            <p className="max-w-3xl mx-auto text-gray-600 mt-6 text-lg leading-8">
                We look forward to welcoming students, parents and the
                wider school community to these exciting events.
            </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

            {/* Event 1 */}

            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-200 hover:-translate-y-2 transition duration-500">

                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">

                    <div className="bg-[#071B3A] text-white rounded-2xl px-5 py-4 text-center">

                        <h3 className="text-3xl font-bold">
                            15
                        </h3>

                        <p className="uppercase text-sm tracking-widest">
                            Aug
                        </p>

                    </div>

                    <div>

                        <h3 className="text-2xl font-bold text-[#1A2238]">
                            New Academic Session
                        </h3>

                        <p className="text-gray-500 mt-2">
                            8:00 AM • School Campus
                        </p>

                    </div>

                </div>

                <p className="text-gray-600 leading-8 mt-8">
                    We are excited to welcome both new and returning
                    students as we begin another year filled with
                    learning, discovery and excellence.
                </p>

            </div>

            {/* Event 2 */}

            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-200 hover:-translate-y-2 transition duration-500">

                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">

                    <div className="bg-[#071B3A] text-white rounded-2xl px-5 py-4 text-center">

                        <h3 className="text-3xl font-bold">
                            22
                        </h3>

                        <p className="uppercase text-sm tracking-widest">
                            Aug
                        </p>

                    </div>

                    <div>

                        <h3 className="text-2xl font-bold text-[#1A2238]">
                            Parents' Orientation
                        </h3>

                        <p className="text-gray-500 mt-2">
                            10:00 AM • School Hall
                        </p>

                    </div>

                </div>

                <p className="text-gray-600 leading-8 mt-8">
                    Parents will meet teachers, explore school
                    facilities and learn about academic expectations
                    for the new session.
                </p>

            </div>

            {/* Event 3 */}

            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-200 hover:-translate-y-2 transition duration-500">

                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">

                    <div className="bg-[#071B3A] text-white rounded-2xl px-5 py-4 text-center">

                        <h3 className="text-3xl font-bold">
                            05
                        </h3>

                        <p className="uppercase text-sm tracking-widest">
                            Sep
                        </p>

                    </div>

                    <div>

                        <h3 className="text-2xl font-bold text-[#1A2238]">
                            Inter-House Sports
                        </h3>

                        <p className="text-gray-500 mt-2">
                            9:00 AM • Sports Arena
                        </p>

                    </div>

                </div>

                <p className="text-gray-600 leading-8 mt-8">
                    Students will compete in athletics and team sports,
                    promoting discipline, teamwork and healthy
                    competition.
                </p>

            </div>

        </div>

    </div>

</section>
{/* ======================================================
                Student Spotlight
====================================================== */}

<section className="py-16 sm:py-20 lg:py-28 bg-[#F8FAFC]">

    <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10 sm:mb-16">

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
                Student Spotlight
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2238] mt-4">
                Celebrating Excellence
            </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-0 lg:gap-16 items-center bg-white rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden">

            <img
                src={news2}
                alt=""
                className="w-full h-72 sm:h-[400px] lg:h-[500px] object-cover"
            />

            <div className="p-6 sm:p-8 lg:p-12">

                <span className="text-[#F4B400] uppercase tracking-widest font-semibold">
                    Student of the Month
                </span>

                <h3 className="text-3xl sm:text-4xl font-bold text-[#1A2238] mt-5">
                    Sarah Johnson
                </h3>

                <p className="text-gray-600 leading-8 mt-8 text-lg">

                    Sarah has consistently demonstrated excellence in
                    academics, leadership and community service. Her
                    passion for learning and willingness to support
                    fellow students have made her an outstanding role
                    model within our school community.

                </p>

                <p className="text-gray-600 leading-8 mt-6 text-lg">

                    Through dedication, discipline and a positive
                    attitude, she continues to inspire others to pursue
                    excellence both inside and outside the classroom.

                </p>

            </div>

        </div>

    </div>

</section>

{/* ======================================================
                School Highlights
====================================================== */}

<section className="py-16 sm:py-20 lg:py-28 bg-white">

    <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
                School Highlights
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2238] mt-4">
                Memorable Moments Across Our Campus
            </h2>

            <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600 leading-8">

                From academic success to cultural celebrations and
                sporting achievements, these moments reflect the vibrant
                life of our school community.

            </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">

            {[
                {
                    title: "Debate Team Wins Regional Championship",
                    date: "02 July 2026",
                    text: "Our students impressed judges with exceptional communication, teamwork and critical thinking skills."
                },
                {
                    title: "Graduation Ceremony 2026",
                    date: "10 July 2026",
                    text: "Celebrating another successful graduating class as students prepare for exciting opportunities ahead."
                },
                {
                    title: "STEM Innovation Week",
                    date: "15 July 2026",
                    text: "Students explored robotics, coding and engineering through exciting hands-on activities."
                },
                {
                    title: "Book Week Celebration",
                    date: "18 July 2026",
                    text: "Encouraging a lifelong love for reading through storytelling, competitions and creative activities."
                },
                {
                    title: "Cultural Heritage Day",
                    date: "22 July 2026",
                    text: "Students proudly showcased traditions, music and fashion from different cultures around the world."
                },
                {
                    title: "Football Team Wins City Finals",
                    date: "28 July 2026",
                    text: "An outstanding team performance secured another championship title for our school."
                }

            ].map((item, index) => (

                <div
                    key={index}
                    className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition duration-500"
                >

                    <img
                        src={news1}
                        alt=""
                        className="rounded-2xl h-56 w-full object-cover mb-8"
                    />

                    <p className="text-[#F4B400] font-semibold uppercase text-sm tracking-widest">

                        {item.date}

                    </p>

                    <h3 className="text-2xl font-bold text-[#1A2238] mt-4 leading-snug">

                        {item.title}

                    </h3>

                    <p className="text-gray-600 leading-8 mt-5">

                        {item.text}

                    </p>

                </div>

            ))}

        </div>

    </div>

</section>
{/* ======================================================
                Achievement Statistics
====================================================== */}

<section className="py-16 sm:py-20 lg:py-28 bg-[#071B3A]">

    <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
                Our Impact
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
                Excellence in Numbers
            </h2>

            <p className="text-gray-300 text-lg leading-8 max-w-3xl mx-auto mt-6">

                We are proud of the achievements of our students,
                dedicated staff and supportive parents who continue to
                make Sovop International School a place of excellence.

            </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Card 1 */}

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 text-center border border-white/10 hover:bg-white/15 transition">

                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4B400]">
                    98%
                </h3>

                <p className="text-white text-xl mt-5 font-semibold">
                    Examination Pass Rate
                </p>

            </div>

            {/* Card 2 */}

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 text-center border border-white/10 hover:bg-white/15 transition">

                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4B400]">
                    1,500+
                </h3>

                <p className="text-white text-xl mt-5 font-semibold">
                    Enrolled Students
                </p>

            </div>

            {/* Card 3 */}

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 text-center border border-white/10 hover:bg-white/15 transition">

                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4B400]">
                    35+
                </h3>

                <p className="text-white text-xl mt-5 font-semibold">
                    Qualified Teachers
                </p>

            </div>

            {/* Card 4 */}

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 text-center border border-white/10 hover:bg-white/15 transition">

                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4B400]">
                    25+
                </h3>

                <p className="text-white text-xl mt-5 font-semibold">
                    Clubs & Activities
                </p>

            </div>

        </div>

    </div>

</section>

<Footer />
    </>
  );
}
