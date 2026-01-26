import { useState } from "react";

export default function ProjectCarousel({images = []}){
    const [index, setIndex] = useState(0);
    const total = images.length;
    const canSlide = total > 1;

    const next = () => setIndex((i) => (i + 1) % total);
    const prev = () => setIndex((i) => (i - 1 + total) % total);

    return(
        <div className="relative overflow-hidden bg-zinc-900">
            <div className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${index * 100}%)` }}>
                {images.map((src, i) => (
                    <img src={src} 
                    alt="" 
                    key={src + i}
                    className="h-60 w-full flex-shrink-0 object-contain"
                    loading="lazy"/>
                ))}
            </div>

            {canSlide && (
                <>
                    <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-sm hover:bg-black"
                    aria-label="Anterior">
                        ◀
                    </button>

                    <button
                        onClick={next}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-sm hover:bg-black"
                        aria-label="Siguiente"
                    >
                        ▶
                    </button>
                </>
            )}
        </div>
    );
}