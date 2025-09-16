'use client';

import { ScrollReveal } from './Sections';

// Componente Carrossel de Módulos
export const CarouselModulos = () => {
    const modulos = [
        { id: 1, title: "Fundamentos da Menopausa", description: "Entenda os conceitos básicos e mudanças hormonais" },
        { id: 2, title: "Hormônios e Equilíbrio", description: "Aprenda sobre modulação hormonal natural" },
        { id: 3, title: "Nutrição Especializada", description: "Alimentação específica para esta fase da vida" },
        { id: 4, title: "Exercícios e Bem-estar", description: "Atividades físicas adaptadas para sua idade" },
        { id: 5, title: "Saúde Mental", description: "Cuidados com a mente e bem-estar emocional" },
        { id: 6, title: "Relacionamentos", description: "Como manter relacionamentos saudáveis" }
    ];

    // Duplicar os módulos para criar o efeito de carrossel infinito
    const modulosDuplicados = [...modulos, ...modulos];

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-black-dark mb-6 text-shadow">
                            Acabe com os sintomas na Menopausa e o Climatério em 1 só lugar
                        </h2>
                        <h3 className="text-2xl md:text-3xl font-semibold text-gradient mb-6">
                            Módulos do Curso
                        </h3>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Conteúdo completo e estruturado para sua transformação
                        </p>
                    </div>
                </ScrollReveal>

                <div className="carousel-container">
                    <div className="carousel-track" style={{ width: '200%' }}>
                        {modulosDuplicados.map((modulo, index) => (
                            <div key={`${modulo.id}-${index}`} className="flex-shrink-0 w-1/6 px-4">
                                <div className="card-hover bg-white p-6 rounded-3xl shadow-xl border border-rose-100 hover:border-rose-300 transition-all duration-300">
                                    <div className="text-center">
                                        <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6 animate-float">
                                            {modulo.id}
                                        </div>
                                        <h4 className="text-xl font-bold text-black-dark mb-3">
                                            Módulo {modulo.id}
                                        </h4>
                                        <h5 className="text-lg font-semibold text-rose-600 mb-4">
                                            {modulo.title}
                                        </h5>
                                        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                                            {modulo.description}
                                        </p>
                                        <div className="w-full h-40 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-rose-200">
                                            <span className="text-rose-400 text-sm font-medium">[Espaço para imagem do módulo]</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <ScrollReveal>
                    <div className="text-center mt-12">
                        <div className="inline-flex items-center space-x-2 text-gray-500">
                            <div className="w-2 h-2 bg-rose-400 rounded-full animate-pulse"></div>
                            <span className="text-sm">Carrossel contínuo - Passe o mouse para pausar</span>
                            <div className="w-2 h-2 bg-rose-400 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};
