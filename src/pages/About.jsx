
import { HeroPanel } from '../components/HeroPanel';

export const About = () => {
    return (
        <div className="w-full flex flex-col items-center">
            <section className="w-full">
                <div className="relative w-full h-[42vh] rounded-b-2xl overflow-hidden about-hero">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#6a00f4] to-[#ff6a00] opacity-90"></div>
                    <div className="absolute inset-0 flex items-center justify-center z-20 p-6">
                        <div className="text-center text-white">
                            <h2 className="text-3xl font-bold">Acerca de Nosotros</h2>
                            <p className="mt-2 max-w-xl mx-auto">Somos un equipo apasionado por Pokémon y la experiencia de usuario. Esta Pokédex es un proyecto de diseño moderno.</p>
                        </div>
                    </div>
                    <div className="absolute right-8 bottom-[-20px] w-48 h-48 rounded-full bg-white/10 flex items-center justify-center shadow-lg overflow-hidden">
                        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png" alt="Mewtwo" className="w-40 h-40 object-contain"/>
                    </div>
                </div>
            </section>

            <section className="mt-10 max-w-3xl mx-auto bg-white shadow-md rounded-xl p-8 text-center border border-gray-200">
                <h3 className="text-2xl font-semibold">Nuestra Misión</h3>
                <p className="mt-4 text-gray-600">Crear una Pokédex accesible y visualmente atractiva para aprender y disfrutar.</p>
            </section>
        </div>
    );
};
