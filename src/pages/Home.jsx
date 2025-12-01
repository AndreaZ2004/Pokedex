import { HeroPanel } from "../components/HeroPanel";
import { PokeList } from "../components/Pokedex/PokeList";

export const Home = () => {
    return (
        <>
            <HeroPanel photoId="340" />

            <section className="py-10 px-6">
                <div className="max-w-5xl mx-auto bg-white shadow-sm rounded-2xl p-8 border border-gray-100">
                    <h2 className="text-3xl font-semibold mb-6 text-center">
                        Explora tus Pokémon Favoritos
                    </h2>

                    <PokeList />
                </div>
            </section>
        </>
    );
};
