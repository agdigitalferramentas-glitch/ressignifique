'use client';

// Componente Footer
export const Footer = () => (
    <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-2">
                    <h3 className="text-2xl font-bold mb-4 gradient-rose-gold">
                        Ressigniflix
                    </h3>
                    <p className="text-gray-300 mb-4">
                        Ressignifique a menopausa com a Dra. Beatriz Tupinambá
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Transparência</h4>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="#" className="hover:text-white">Política de Privacidade</a></li>
                        <li><a href="#" className="hover:text-white">Termos de Uso</a></li>
                        <li><a href="#" className="hover:text-white">Fale conosco</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Contato</h4>
                    <div className="space-y-2 text-gray-300">
                        <p>(19) 98166-7587</p>
                        <p className="text-sm">Suporte Oficial WhatsApp</p>
                        <p>suporte@ressignifiqueamenopausa.com</p>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
                <p>2025 © Todos os direitos reservados. Dra Beatriz Tupinambá</p>
            </div>
        </div>
    </footer>
);
