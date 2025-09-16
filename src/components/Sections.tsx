'use client';

import { useEffect, useRef, useState } from 'react';

// Componente para animações de scroll
export const ScrollReveal = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={`scroll-reveal ${isVisible ? 'revealed' : ''} ${className}`}>
            {children}
        </div>
    );
};

// Componente Curso Completo
export const CursoCompletoSection = () => (
    <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
            <ScrollReveal>
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                        CURSO COMPLETO + PROFESSORES CONVIDADOS
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Tudo o que você precisa, na palma da mão, em um único aplicativo.
                    </p>
                </div>
            </ScrollReveal>

            <ScrollReveal>
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-lg text-gray-700 mb-6">
                        Além de conviver com os terríveis sintomas da menopausa, você lida diariamente com informações sem embasamento científico, que não resolvem o problema e te deixam ainda mais confusa sobre o que fazer para acabar com os sintomas.
                    </p>
                    <p className="text-lg text-gray-700 mb-6">
                        Ora te dizem que você precisa aceitar, que "menopausa é assim mesmo", e ora te vendem pílulas milagrosas que prometem mundos e fundos.
                    </p>
                    <p className="text-lg text-gray-700 mb-8">
                        Você precisa de informações confiáveis, de quem é especialista em menopausa e climatério.
                    </p>
                    <p className="text-xl font-semibold text-black">
                        E o passo a passo organizado, para aplicar e se ver livre dos sintomas que estão levando sua vitalidade embora, está dentro do Ressigniflix.
                    </p>
                </div>
            </ScrollReveal>
        </div>
    </section>
);

// Componente Módulos (mantido para compatibilidade, mas será substituído pelo CarouselModulos)
export const ModulosSection = () => {
    const modulos = [
        { id: 1, title: "Fundamentos da Menopausa" },
        { id: 2, title: "Hormônios e Equilíbrio" },
        { id: 3, title: "Nutrição Especializada" },
        { id: 4, title: "Exercícios e Bem-estar" },
        { id: 5, title: "Saúde Mental" },
        { id: 6, title: "Relacionamentos" }
    ];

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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {modulos.map((modulo, index) => (
                        <ScrollReveal key={modulo.id}>
                            <div className="card-hover bg-white p-8 rounded-3xl shadow-xl border border-rose-100 hover:border-rose-300 transition-all duration-300">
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
                                    <div className="w-full h-48 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-rose-200">
                                        <span className="text-rose-400 text-sm font-medium">[Espaço para imagem do módulo]</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Componente Especialistas
export const EspecialistasSection = () => {
    const especialistas = [
        { name: "Dra. Ana Silva", specialty: "Nutrição Funcional" },
        { name: "Dra. Maria Santos", specialty: "Endocrinologia" },
        { name: "Dra. Paula Costa", specialty: "Psicologia" },
        { name: "Dra. Carla Lima", specialty: "Fisioterapia" },
        { name: "Dra. Julia Mendes", specialty: "Cardiologia" },
        { name: "Dra. Rosa Oliveira", specialty: "Dermatologia" }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-white to-gray-50">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-black-dark mb-6 text-shadow">
                            Bônus Exclusivos
                        </h2>
                        <p className="text-xl text-gray-600">
                            Especialistas renomadas compartilhando conhecimento
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {especialistas.map((especialista, index) => (
                        <ScrollReveal key={index}>
                            <div className="card-hover bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-3xl border border-rose-200 hover:border-rose-400 transition-all duration-300">
                                <div className="text-center">
                                    <div className="w-28 h-28 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-rose-200">
                                        <span className="text-rose-400 text-sm font-medium">[Espaço para foto da especialista]</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-black-dark mb-3">
                                        {especialista.name}
                                    </h4>
                                    <p className="text-rose-600 font-semibold text-lg">
                                        {especialista.specialty}
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Componente Call to Action
export const CallToActionSection = () => (
    <section className="py-20 bg-gradient-to-br from-rose-100 via-pink-100 to-white">
        <div className="container mx-auto px-4 text-center">
            <ScrollReveal>
                <h2 className="text-4xl md:text-5xl font-bold text-black-dark mb-8 text-shadow">
                    Para quem está cansada de viver, dominada pelos sintomas da menopausa e está pronta para viver a fase mais plena de sua vida.
                </h2>
            </ScrollReveal>

            <ScrollReveal>
                <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
                    O que você precisa fazer para aproveitar essa oportunidade é simples!
                </p>
            </ScrollReveal>

            <ScrollReveal>
                <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
                    Basta clicar no botão e fazer sua inscrição! Esta é a sua melhor oportunidade do ano, e provavelmente da sua vida, para aproveitar o Ressignifique e eliminar de vez os sintomas da menopausa e o climatério
                </p>
            </ScrollReveal>

            <ScrollReveal>
                <a href="#planos" className="btn-primary text-xl px-12 py-4 animate-pulse-custom">
                    QUERO ENTRAR AGORA
                </a>
            </ScrollReveal>
        </div>
    </section>
);

// Componente Benefícios
export const BeneficiosSection = () => {
    const beneficios = [
        "Todo o Método Ressignifique",
        "Checklist de atividades semanal",
        "Encontro Mensal ao vivo comigo",
        "Clube do livro – para nosso desenvolvimento pessoal",
        "Comunidade Exclusiva das assinantes",
        "E muito mais conteúdos exclusivos no app"
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-white to-gray-50">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-black-dark mb-6 text-shadow">
                            Tudo na palma da mão!
                        </h2>
                        <p className="text-xl text-gray-600">
                            Para você ver e rever quando e onde quiser!
                        </p>
                    </div>
                </ScrollReveal>

                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        {beneficios.map((beneficio, index) => (
                            <ScrollReveal key={index}>
                                <div className="flex items-center space-x-4 p-6 bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl border border-rose-100 hover:border-rose-300 transition-all duration-300">
                                    <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-white text-sm font-bold">✓</span>
                                    </div>
                                    <span className="text-gray-700 font-medium text-lg">{beneficio}</span>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <ScrollReveal>
                        <div className="text-center">
                            <a href="#planos" className="btn-primary text-lg px-10 py-3">
                                QUERO ENTRAR PRO RESSIGNIFLIX
                            </a>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};
