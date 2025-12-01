import { HeroPanel } from "../components/HeroPanel";

export const NotFound = () => {
    return (
        <div className="flex flex-col items-center px-6 py-12 text-center">
            <HeroPanel photoId="260" />

            <div className="mt-10 max-w-xl bg-white shadow-md border border-gray-200 rounded-xl p-8">
                <h1 className="text-4xl font-bold mb-4">404</h1>

                <p className="text-gray-600 text-lg leading-relaxed">
                    La página que buscas no existe o fue movida.  
                    Te recomendamos volver al inicio y continuar explorando.
                </p>
            </div>
        </div>
    );
};
