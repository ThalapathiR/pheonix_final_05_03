import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ContactPage = () => {
    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />

            {/* HERO */}
            <section className="pt-32 pb-20 text-center px-4">
                <h1 className="font-display text-6xl md:text-7xl font-black uppercase">
                    CONTACT <span className="text-primary">PHOENIX</span>
                </h1>

                <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
                    Ready to transform your body? Reach out to our team and start your
                    fitness journey today.
                </p>
            </section>

            {/* CONTACT CARDS */}
            <section className="container-max mx-auto px-4 grid md:grid-cols-3 gap-6 mb-20 animate-fade-in-up">

                <div className="bg-white/5 border border-white/10 p-8 rounded-xl text-center hover:border-primary transition">
                    <h3 className="text-xl font-bold mb-3">Visit Our Gym</h3>
                    <p className="text-white/60">
                        3rd Floor, Srinivasha complex, 94, Avinashi Rd, Peelamedu, Coimbatore
                    </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-xl text-center hover:border-primary transition">
                    <h3 className="text-xl font-bold mb-3">Call Us</h3>
                    <p className="text-white/60">+91 9524295060</p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-xl text-center hover:border-primary transition">
                    <h3 className="text-xl font-bold mb-3">Email</h3>
                    <p className="text-white/60">info@phoenixgym.com</p>
                </div>

            </section>

            {/* CONTACT FORM SECTION */}
            <section className="container-max mx-auto px-4 grid md:grid-cols-2 gap-16 mb-24">

                {/* LEFT TEXT */}
                <div className="animate-fade-in-up" stroke-delay="100">
                    <h2 className="text-4xl font-bold mb-6">
                        Start Your Fitness Journey
                    </h2>

                    <p className="text-white/60 mb-6">
                        Whether you want to lose weight, build muscle, or improve your
                        overall fitness, our expert trainers are here to guide you every
                        step of the way.
                    </p>

                    <p className="text-white/60">
                        Fill out the form and our team will contact you shortly.
                    </p>
                </div>

                {/* FORM */}
                <div className="bg-white/5 border border-white/10 p-10 rounded-xl animate-fade-in-up" stroke-delay="200">

                    <form className="space-y-5">

                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full bg-black border border-white/20 p-3 rounded-md focus:border-primary outline-none text-white"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full bg-black border border-white/20 p-3 rounded-md focus:border-primary outline-none text-white"
                        />

                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full bg-black border border-white/20 p-3 rounded-md focus:border-primary outline-none text-white"
                        />

                        <textarea
                            rows={4}
                            placeholder="Message"
                            className="w-full bg-black border border-white/20 p-3 rounded-md focus:border-primary outline-none text-white"
                        />

                        <button
                            type="button"
                            className="w-full bg-primary text-black font-semibold py-3 rounded-md hover:opacity-90 transition"
                        >
                            Send Message
                        </button>

                    </form>

                </div>

            </section>

            {/* MAP SECTION */}
            <section className="container-max mx-auto px-4 mb-24 animate-fade-in-up" stroke-delay="300">

                <div className="rounded-xl overflow-hidden border border-white/10">
                    <iframe
                        title="Phoenix Gym Map"
                        src="https://www.google.com/maps?q=94,+Avinashi+Rd,+Peelamedu,+Coimbatore&output=embed"
                        className="w-full h-[400px]"
                        loading="lazy"
                    ></iframe>
                </div>

            </section>

            <Footer />
        </div>
    );
};

export default ContactPage;