'use client';

import { ScrollReveal } from './Sections';

// Componente Planos
export const PlanosSection = () => {
    const planos = [
        {
            nome: "Plano Anual",
            popular: true,
            precoOriginal: "R$99,90",
            precoAtual: "R$49,90/mês",
            precoVista: "R$598,80 à vista",
            beneficios: [
                "O Método Ressignifique Completo",
                "Checklist de atividades semanal",
                "Encontro mensal ao vivo",
                "Clube do Livro - para desenvolvimento pessoal",
                "Lives gravadas",
                "Suporte no WhatsApp",
                "Comunidade exclusiva das assinantes"
            ]
        },
        {
            nome: "Plano Semestral",
            popular: false,
            precoOriginal: "R$89,90",
            precoAtual: "R$69,90/mês",
            precoVista: "R$419,40 à vista",
            beneficios: [
                "O Método Ressignifique Completo",
                "Checklist de atividades semanal",
                "Encontro mensal ao vivo",
                "Clube do Livro - para desenvolvimento pessoal",
                "Lives gravadas",
                "Suporte no WhatsApp",
                "Comunidade exclusiva das assinantes"
            ]
        },
        {
            nome: "Plano Mensal",
            popular: false,
            precoOriginal: "R$99,90",
            precoAtual: "R$89,90/mês",
            precoVista: null,
            beneficios: [
                "O Método Ressignifique Completo",
                "Checklist de atividades semanal",
                "Encontro mensal ao vivo",
                "Clube do Livro - para desenvolvimento pessoal",
                "Lives gravadas",
                "Suporte no WhatsApp",
                "Comunidade exclusiva das assinantes"
            ]
        }
    ];

    return (
        <section id="planos" className="py-20 gradient-bg-rose-gold">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                            Os pacotes agora só dependem de você!
                        </h2>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                            Assine agora e começe hoje mesmo a se libertar da falta de libido, insônia, fogachos e sintomas de climatério e menopausa.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {planos.map((plano, index) => (
                        <ScrollReveal key={index}>
                            <div className={`card-hover bg-white p-8 rounded-2xl shadow-lg relative ${plano.popular ? 'ring-4 ring-rose-400' : ''}`}>
                                {plano.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-gradient-to-r from-rose-500 to-yellow-400 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                            Mais escolhido 🔥
                                        </span>
                                    </div>
                                )}

                                <div className="text-center mb-8">
                                    <h3 className="text-2xl font-bold text-black mb-4">{plano.nome}</h3>
                                    <div className="mb-4">
                                        <span className="text-lg text-gray-500 line-through">De {plano.precoOriginal}</span>
                                        <div className="text-3xl font-bold gradient-rose-gold">
                                            por {plano.precoAtual}
                                        </div>
                                        {plano.precoVista && (
                                            <div className="text-lg text-gray-600">
                                                ou {plano.precoVista}
                                            </div>
                                        )}
                                    </div>
                                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium inline-block">
                                        7 dias de garantia
                                    </div>
                                </div>

                                <div className="space-y-3 mb-8">
                                    {plano.beneficios.map((beneficio, beneficioIndex) => (
                                        <div key={beneficioIndex} className="flex items-center space-x-3">
                                            <div className="w-5 h-5 bg-gradient-to-r from-rose-500 to-yellow-400 rounded-full flex items-center justify-center">
                                                <span className="text-white text-xs">✓</span>
                                            </div>
                                            <span className="text-gray-700">{beneficio}</span>
                                        </div>
                                    ))}
                                </div>

                                <a href="#" className="btn-primary w-full text-center block">
                                    QUERO ESSE PLANO
                                </a>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
