import { useState, useEffect } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/section-engagement.jpg";
import gallery8 from "@/assets/section-wellness.jpg";
import gallery9 from "@/assets/locker-room.png";
import gallery10 from "@/assets/workouts/group-fitness.png";
import { Maximize2, X } from "lucide-react";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const images = [
    { src: gallery1, alt: "Free Weights Area", title: "Elite Strength Zone", span: "md:col-span-2 md:row-span-2" },
    { src: gallery2, alt: "Functional Training", title: "Performance Turf" },
    { src: gallery3, alt: "Group Studio", title: "Energy Studio" },
    { src: gallery4, alt: "Cardio Deck", title: "Panoramic Cardio" },
    { src: gallery7, alt: "Community Area", title: "Vibrant Community" },
    { src: gallery5, alt: "Combat Zone", title: "Pro Combat Ring", span: "md:col-span-2" },
    { src: gallery8, alt: "Wellness Studio", title: "Holistic Wellness" },
    { src: gallery9, alt: "Locker Room", title: "VIP Locker Rooms", span: "md:col-span-2" },
    { src: gallery10, alt: "Group Fitness", title: "Group Synergy" },
    { src: gallery6, alt: "Recovery Area", title: "Luxury Recovery", span: "md:col-span-2 md:row-span-2" },
  ];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };

    if (selectedImage) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKey);
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedImage]);

  return (
    <section className="py-28 bg-black relative overflow-hidden">

      <div className="container-max mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-4">
            Our Facility
          </p>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            EXPERIENCE <span className="text-primary">PHOENIX GYM</span>
          </h2>

          <p className="text-white/60 text-lg">
            Step inside Phoenix Gym and explore a training environment built
            for performance, strength, and transformation. Our facility combines
            world-class equipment, premium recovery zones, and modern workout
            spaces designed to help you reach your full potential.
          </p>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-flow-row-dense grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[260px]">

          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage({ src: img.src, title: img.title })}
              className={`relative overflow-hidden rounded-2xl group ${img.span || ""}`}
            >

              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition flex items-end p-6">

                <div className="flex justify-between items-center w-full">

                  <div>
                    <h3 className="text-white text-xl font-bold">
                      {img.title}
                    </h3>
                    <p className="text-primary text-xs uppercase tracking-wider">
                      Phoenix Gym
                    </p>
                  </div>

                  <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-full">
                    <Maximize2 size={18} />
                  </div>

                </div>

              </div>

            </button>
          ))}

        </div>

        {/* CTA SECTION */}
        <div className="text-center mt-24 max-w-2xl mx-auto">

          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Train at Phoenix Gym?
          </h3>

          <p className="text-white/60 mb-8">
            Join a community of dedicated athletes and fitness enthusiasts who
            train in a premium environment designed for real results.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">

            <a
              href="/contact"
              className="px-8 py-4 bg-primary text-black font-semibold rounded-lg hover:opacity-90 transition"
            >
              Join Now
            </a>

            <a
              href="/services"
              className="px-8 py-4 border border-white/20 text-white rounded-lg hover:border-primary hover:text-primary transition"
            >
              Explore Services
            </a>

          </div>

        </div>

      </div>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >

          <div
            className="relative max-w-6xl w-full"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-primary"
            >
              <X size={32} />
            </button>

            <img
              src={selectedImage.src}
              alt="Preview"
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />

            <p className="text-center text-white mt-4 text-lg font-semibold">
              {selectedImage.title}
            </p>

          </div>

        </div>
      )}
    </section>
  );
};

export default GallerySection;