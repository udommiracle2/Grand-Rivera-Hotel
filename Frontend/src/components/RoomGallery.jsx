import { useState } from "react";

function RoomGallery({ images = [], title }) {
    const [index, setIndex] = useState(0);
    const count = images.length;

    if (count === 0)
        return (
            <div className="h-72 rounded-2xl border border-[#E8D8B9]/60 flex items-center justify-center opacity-60">
                No photos yet
            </div>
        );

    const prev = () => setIndex((i) => (i - 1 + count) % count);
    const next = () => setIndex((i) => (i + 1) % count);

    const onKeyDown = (e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
    };

    return (
        <div
            className="flex flex-col gap-3 outline-none"
            tabIndex={0}
            onKeyDown={onKeyDown}
        >
            {/* Main photo */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E8D8B9]/60">
                <img
                    src={images[index]}
                    alt={`${title} photo ${index + 1}`}
                    className="w-full h-72 md:h-96 object-cover"
                />

                {count > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Previous photo"
                            className="absolute left-3 top-1/2 cursor-pointer -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white text-2xl leading-none hover:bg-black/70 transition"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            onClick={next}
                            aria-label="Next photo"
                            className="absolute right-3 top-1/2 cursor-pointer -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white text-2xl leading-none hover:bg-black/70 transition"
                        >
                            ›
                        </button>
                        <span className="absolute bottom-3 right-3 text-sm px-3 py-1 rounded-full bg-black/60 text-white">
                            {index + 1} / {count}
                        </span>
                    </>
                )}
            </div>

            {/* Thumbnails */}
            {count > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {images.map((url, i) => (
                        <button
                            key={url}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Show photo ${i + 1}`}
                            className={`shrink-0 rounded-lg overflow-hidden cursor-pointer border-2 transition ${i === index
                                    ? "border-[#FF8C2B]"
                                    : "border-transparent opacity-70 hover:opacity-100"
                                }`}
                        >
                            <img src={url} alt="" className="w-20 h-16 object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default RoomGallery;