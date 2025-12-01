import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Outlet } from "react-router";

export const Layout = () => {
    return (
        <section className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
            <Header title="Pokedex 2025" />

            <main className="flex-1 px-6 py-8 max-w-6xl mx-auto w-full">
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                    <Outlet />
                </div>
            </main>

            <Footer />
        </section>
    );
};
