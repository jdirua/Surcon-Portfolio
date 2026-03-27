import Image from 'next/image';

export default function Home() {
  return (
      <div className="flex-1 container mx-auto p-4">
        {/* Hero Section */}
        <section id="home" className="relative min-h-[60vh] text-center py-24 mb-16 flex flex-col items-center justify-center glass-card">
            <div className="relative z-10">
                <h1 className="text-5xl font-bold mb-4 text-teal-glow">Excellence in Surveying and Construction</h1>
                <p className="text-xl mb-8">The Masta Mak - Precision in Every Dimension.</p>
                <p className="text-lg mt-4">Led by a team of experienced professionals, we are your capable service provider for construction and land development projects.</p>
                <div className="mt-8">
                    <a href="#projects" className="bg-accent-red hover:bg-[#c42d39] text-white font-bold py-3 px-6 rounded-lg mr-4 transition-colors duration-300">Our Projects</a>
                    <a href="#contact" className="bg-primary-blue hover:bg-[#142a4a] text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">Contact Us</a>
                </div>
            </div>
        </section>

        {/* About Us */}
        <section id="about" className="my-16 glass-card">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-4xl font-bold mb-4 text-teal-glow">About Us</h2>
                    <p className="text-lg">Surcon Limited is a small, multi-disciplinary surveying, engineering, and land development firm based in Lae, Papua New Guinea. Established as a registered company, the firm specializes in topographic and cadastral surveying, bulk earthworks, and customary land development. The business is led by a team of experienced professionals in surveying, civil engineering, and accounting, positioning itself as a capable service provider for construction and land development projects.</p>
                </div>
                <div className="relative w-full h-96 rounded-lg overflow-hidden">
                    <Image src="/assets/images/masta.PNG" alt="A Surcon surveyor operating a total station in the field." fill style={{ objectFit: 'cover' }} />
                </div>
            </div>
        </section>

        {/* Services */}
        <section id="services" className="my-16 glass-card">
            <h2 className="text-4xl font-bold mb-8 text-center text-teal-glow">Our Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="p-6 rounded-lg">
                    <h3 className="text-2xl font-bold mb-2 text-teal-glow">Surveying</h3>
                    <ul className="list-disc list-inside">
                        <li>Topographic / Digital Terrain Modeling (DTM) Surveys</li>
                        <li>Cadastral Surveying</li>
                        <li>Subdivision Planning and Surveying</li>
                        <li>Route & Pipeline Surveys</li>
                        <li>Engineering & Design Surveys</li>
                    </ul>
                </div>
                <div className="p-6 rounded-lg">
                    <h3 className="text-2xl font-bold mb-2 text-teal-glow">Construction</h3>
                    <ul className="list-disc list-inside">
                        <li>Project Management & Supervision</li>
                        <li>Site Preparation & Earthworks</li>
                        <li>Foundation & Piling Set-Out</li>
                        <li>Road & Infrastructure Construction</li>
                        <li>Residential & Commercial Building</li>
                    </ul>
                </div>
                <div className="p-6 rounded-lg">
                    <h3 className="text-2xl font-bold mb-2 text-teal-glow">Land Administration</h3>
                    <ul className="list-disc list-inside">
                        <li>State Lease Allocation Processing and Tender Applications</li>
                        <li>Customary Land Development, including Conversion and Registration</li>
                        <li>Physical Planning Advice and Application Processing</li>
                    </ul>
                </div>
            </div>
        </section>

        {/* Projects */}
        <section id="projects" className="my-16 glass-card">
            <h2 className="text-4xl font-bold mb-8 text-center text-teal-glow">Major Projects</h2>
            <div id="project-grid" className="grid md:grid-cols-3 gap-8">
                <div className="project-card rounded-lg overflow-hidden" data-category="surveying">
                    <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2 text-teal-glow">Chimbu Teachers College Relocation</h3>
                        <p>Topographical Survey for design and construction in Kundiawa, Simbu Province (2016).</p>
                    </div>
                </div>
                <div className="project-card rounded-lg overflow-hidden" data-category="surveying">
                    <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2 text-teal-glow">Subdivision Survey</h3>
                        <p>Portion 78c and 646c at Nadzab, Morobe Province.</p>
                    </div>
                </div>
                <div className="project-card rounded-lg overflow-hidden" data-category="surveying">
                    <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2 text-teal-glow">Water Pipe Route Survey & Design</h3>
                        <p>Nine-mile junction to Duran Farm Housing Estate, Port Moresby (2018).</p>
                    </div>
                </div>
                <div className="project-card rounded-lg overflow-hidden" data-category="construction">
                    <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2 text-teal-glow">Piling Set-outs</h3>
                        <p>11-mile Goodman Fielder International Factory construction, Lae, Morobe Province (2019).</p>
                    </div>
                </div>
                <div className="project-card rounded-lg overflow-hidden" data-category="surveying">
                    <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2 text-teal-glow">Road DTM Survey & Design</h3>
                        <p>10 km road, Sogura to Sepipa, Magarima, Hela Province (2019).</p>
                    </div>
                </div>
                <div className="project-card rounded-lg overflow-hidden" data-category="surveying">
                    <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2 text-teal-glow">Bridge Site Survey</h3>
                        <p>Madange, for R&Sons Construction (2019).</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Team */}
        <section id="team" className="my-16 glass-card">
            <h2 className="text-4xl font-bold mb-8 text-center text-teal-glow">Our Team</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="p-6 rounded-lg">
                    <h3 className="text-2xl font-bold text-teal-glow">Teddy Gola</h3>
                    <p className="font-bold">Team Leader</p>
                    <p>Former surveyor at Harmony Gold Mine with 11 years of experience in Mining, Construction, and Cadastral Surveying.</p>
                </div>
                <div className="p-6 rounded-lg">
                    <h3 className="text-2xl font-bold text-teal-glow">Joe Kamin</h3>
                    <p className="font-bold">Civil Engineer</p>
                    <p>Graduate of Unitech with over eight years of experience in civil construction. Registered member of the Institute of Engineers.</p>
                </div>
                <div className="p-6 rounded-lg">
                    <h3 className="text-2xl font-bold text-teal-glow">Simon Paru</h3>
                    <p className="font-bold">Accountant</p>
                    <p>Certified Practicing Accountant (CPA) with experience at Deloitte, KPMG, and as a private consultant.</p>
                </div>
            </div>
        </section>

        {/* Equipment */}
        <section id="equipment" className="my-16 glass-card">
            <h2 className="text-4xl font-bold mb-8 text-center text-teal-glow">Specialized Equipment</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="equipment-card p-6 rounded-lg">
                    <h3 className="text-2xl font-bold mb-2 text-teal-glow">Hardware</h3>
                    <ul className="list-disc list-inside">
                        <li>SET550XR Topcon Total Stations</li>
                        <li>Topcon GPS Set</li>
                        <li>RTK GPS</li>
                        <li>(4) HP Personal Computers</li>
                        <li>(2) HP DraftPro Plotters</li>
                        <li>(1) 4x4 Motor Vehicle</li>
                    </ul>
                </div>
                <div className="equipment-card p-6 rounded-lg">
                    <h3 className="text-2xl font-bold mb-2 text-teal-glow">Software</h3>
                    <ul className="list-disc list-inside">
                        <li>SURPAC 6.2.2 (Digital Terrain Modelling)</li>
                        <li>AutoCAD 14.0/2011</li>
                        <li>CIVIL CAD</li>
                        <li>Xero Accounting Software</li>
                    </ul>
                </div>
                <div className="equipment-card p-6 rounded-lg">
                    <h3 className="text-2xl font-bold mb-2 text-teal-glow">Access</h3>
                    <p className="">Modern GPS Technology for positional tasks and Digital Analytical Plotters for photogrammetric tasks.</p>
                </div>
            </div>
        </section>

        {/* Contact */}
        <section id="contact" className="my-16 glass-card">
            <h2 className="text-4xl font-bold mb-8 text-center text-teal-glow">Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 rounded-lg">
                    <form>
                        <div className="mb-4">
                            <label htmlFor="name" className="block font-bold mb-2">Name</label>
                            <input type="text" id="name" className="w-full px-3 py-2 border rounded-lg bg-transparent text-white" placeholder="Your Name"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block font-bold mb-2">Email</label>
                            <input type="email" id="email" className="w-full px-3 py-2 border rounded-lg bg-transparent text-white" placeholder="Your Email"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="message" className="block font-bold mb-2">Message</label>
                            <textarea id="message" rows={4} className="w-full px-3 py-2 border rounded-lg bg-transparent text-white" placeholder="Your Message"></textarea>
                        </div>
                        <button type="submit" className="bg-accent-red hover:bg-red-700 font-bold py-3 px-6 rounded-lg">Send Message</button>
                    </form>
                </div>
                <div className="text-lg">
                    <h3 className="text-3xl font-bold mb-4 text-teal-glow">Contact Details</h3>
                    <p><strong>Physical Address:</strong> Section 205, Allotment 28, Eagle Street West, Taraka, Lae 411, Morobe Province, Papua New Guinea.</p>
                    <p><strong>Postal Address:</strong> P.O Box 577, Lae 411, Morobe Province.</p>
                    <p><strong>Telephone:</strong> (675) 78588512 or (675) 75515620</p>
                    <p><strong>Email:</strong> surcon.limited@gmail.com</p>
                </div>
            </div>
        </section>
      </div>
  );
}
