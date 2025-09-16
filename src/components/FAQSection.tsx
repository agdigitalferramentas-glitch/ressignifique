'use client';

import { useState } from 'react';
import { ScrollReveal } from './Sections';

// Componente FAQ com Acordeão
export const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            pergunta: "Estou em dúvida entre a consulta e o aplicativo, qual escolher?",
            resposta: "São experiências diferentes e uma não exclui a outra. Você pode adquirir o aplicativo, acessar as aulas e futuramente ter sua consulta com a Dra. Beatriz. No entanto, a lista de espera para consultas demora mais."
        },
        {
            pergunta: "Como eu acesso o aplicativo?",
            resposta: "Basta baixar no seu celular. Você receberá um e-mail com todas as orientações, não se preocupe."
        },
        {
            pergunta: "Até quando terei acesso ao aplicativo?",
            resposta: "Até o período escolhido da sua assinatura (anual, semestral ou mensal). Após isso, você pode renovar o acesso."
        },
        {
            pergunta: "Como faço para tirar dúvidas?",
            resposta: "O meu time de suporte está preparado para te ajudar. Você terá acesso a eles. No Ressigniflix, além das aulas gravadas, você tem acesso a uma comunidade exclusiva para assinantes do Aplicativo para deixar suas duvidas, dificuldades alem de contribuir com as suas experiências. Se ainda tiver dúvidas mais complexas poderá acionar o nosso suporte no Whatsapp ou enviar um email para suporte@ressiginifiqueamenopausa.com"
        },
        {
            pergunta: "Estou com dificuldade no pagamento, o que fazer?",
            resposta: "Entre em contato com meu time de suporte aqui: Suporte Whatsapp"
        },
        {
            pergunta: "Não tenho experiência com aplicativo ou curso online, tenho medo de não saber mexer.",
            resposta: "O aplicativo é bem fácil e intuitivo, no primeiro painel está tudo o que você precisa, semelhante ao instagram e aqueles que você já está acostumada. Além disso, você terá todo o suporte que precisar pela minha equipe."
        },
        {
            pergunta: "E se eu não gostar?",
            resposta: "Você tem 7 dias de garantia incondicional. Dentro de 7 dias, você pode pedir cancelamento sem precisar justificar. E terá o valor integral reembolsado. O risco é zero."
        }
    ];

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-gradient-to-br from-rose-100 via-pink-100 to-white">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-black-dark mb-6 text-shadow">
                            Perguntas Frequentes
                        </h2>
                        <p className="text-xl text-gray-600">
                            Tire suas dúvidas sobre o Ressigniflix
                        </p>
                    </div>
                </ScrollReveal>

                <div className="max-w-4xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <ScrollReveal key={index}>
                            <div className="bg-white rounded-2xl shadow-lg border border-rose-100 overflow-hidden">
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-rose-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rose-300"
                                >
                                    <h3 className="text-lg font-semibold text-black-dark pr-4">
                                        {faq.pergunta}
                                    </h3>
                                    <div className={`transform transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : 'rotate-0'
                                        }`}>
                                        <svg
                                            className="w-6 h-6 text-rose-500"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </div>
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}>
                                    <div className="px-6 pb-6">
                                        <div className="border-t border-rose-100 pt-4">
                                            <p className="text-gray-700 leading-relaxed">
                                                {faq.resposta}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal>
                    <div className="text-center mt-12">
                        <p className="text-gray-600 mb-4">
                            Ainda tem dúvidas? Entre em contato conosco!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="https://wa.me/5519981667587"
                                className="btn-primary"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                📱 WhatsApp
                            </a>
                            <a
                                href="mailto:suporte@ressignifiqueamenopausa.com"
                                className="btn-secondary"
                            >
                                ✉️ Email
                            </a>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};
