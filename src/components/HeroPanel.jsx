
export const HeroPanel = ({ photoId = "120" }) => {
    return (
        <div className="relative w-full h-[70vh] overflow-hidden rounded-b-2xl shadow-lg hero-panel-gradient">
            {/* Background gradient decorative */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6a00f4] via-[#ff6a00] to-[#ff9a3c] opacity-95"></div>

            {/* Decorative Pokemon orb on left */}
            <div className="absolute -left-10 top-10 w-[420px] h-[420px] rounded-full bg-white/10 backdrop-blur-lg border border-white/5 shadow-xl rotate-12 flex items-center justify-center overflow-hidden">
                <img
                    src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png"
                    alt="Venusaur"
                    className="w-[320px] h-[320px] object-contain transform translate-x-6 -translate-y-4"
                />
            </div>

            {/* Main content area */}
            <div className="absolute inset-0 flex items-end md:items-center">
                <div className="max-w-4xl mx-auto p-8 md:p-16 text-white z-30">
                    <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg leading-tight">Bienvenido a <span className="underline decoration-white/30">Pokédex Modern</span></h1>
                    <p className="mt-4 text-lg md:text-2xl text-white/90 max-w-2xl">Explora fichas, imágenes y estadísticas con un estilo vibrante — morado & naranja.</p>

                    <div className="mt-6 flex gap-4">
                        <button className="btn btn-primary">Explorar</button>
                        <a href="/about" className="btn btn-ghost">Acerca</a>
                    </div>
                </div>
            </div>
        </div>
    );
};
