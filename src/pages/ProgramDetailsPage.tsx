import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { programsData } from "@/data/programsData";

const ProgramDetailsPage = () => {
    const { programId } = useParams();
    const program = programsData.find((p) => p.id === programId);

    if (!program) {
        return <Navigate to="/workouts" replace />;
    }

    return (
        <div className="min-h-screen bg-black texture-grain text-white">
            <Navbar />

            {/* Full-width visual Hero Section */}
            <section className="relative w-full min-h-[60vh] md:min-h-[75vh] flex items-end pb-16 md:pb-24 pt-32 px-6 lg:px-12 animate-fade-in-up">
                {/* Background Image */}
                <div className="absolute inset-0 z-0 overflow-hidden bg-zinc-900">
                    <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover object-center opacity-70"
                    />
                    {/* Dark/Gradient Overlay so text is readable */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="max-w-5xl mx-auto w-full relative z-10">
                    <Link
                        to="/workouts"
                        className="inline-flex items-center text-zinc-300 hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold mb-8 md:mb-12 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 w-fit"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Workouts
                    </Link>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase tracking-tighter mb-6 drop-shadow-2xl">
                        {program.title.split(' ').map((word, i) => (
                            <span key={i} className={i === program.title.split(' ').length - 1 ? 'text-primary' : 'text-white'}>
                                {word}{' '}
                            </span>
                        ))}
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-200 font-body leading-relaxed max-w-3xl border-l-4 border-primary pl-6 drop-shadow-lg">
                        {program.description}
                    </p>
                </div>
            </section>

            <main className="pb-24 pt-16 md:pt-24 relative overflow-hidden">
                {/* Glow Effects */}
                <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-[60%] left-[-10%] w-[30%] h-[30%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10 text-left">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-24 mb-20">
                        <section className="bg-zinc-900/40 p-8 md:p-12 rounded-3xl border border-white/5 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                            <h2 className="text-2xl font-display font-black uppercase text-primary mb-6 flex items-center">
                                Why It's Effective
                            </h2>
                            <p className="text-zinc-300 font-body text-lg leading-relaxed">
                                {program.whyEffective}
                            </p>
                        </section>

                        <section className="bg-zinc-900/40 p-8 md:p-12 rounded-3xl border border-white/5 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                            <h2 className="text-2xl font-display font-black uppercase text-primary mb-6 flex items-center">
                                Why You Should Follow It
                            </h2>
                            <p className="text-zinc-300 font-body text-lg leading-relaxed">
                                {program.whyFollow}
                            </p>
                        </section>
                    </div>

                    <section className="bg-gradient-to-tr from-zinc-900/80 to-black p-8 md:p-14 rounded-3xl border border-white/10 relative overflow-hidden animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
                        <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-10 text-white relative z-10">
                            The <span className="text-primary">Benefits</span>
                        </h2>
                        <ul className="grid md:grid-cols-2 gap-x-12 gap-y-6 relative z-10">
                            {program.detailedBenefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-primary mr-4 shrink-0 mt-0.5" />
                                    <span className="text-zinc-200 font-body text-lg">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Call to Action */}
                    <div className="mt-20 text-center animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center h-16 px-12 rounded-full bg-primary text-primary-foreground font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_50px_rgba(34,197,94,0.5)] uppercase tracking-[0.2em] font-body hover:bg-white hover:text-black"
                        >
                            Start This Program Today
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProgramDetailsPage;
