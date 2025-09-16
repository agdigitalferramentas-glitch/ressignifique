'use client';

import { ScrollReveal } from './Sections';

// Componente FAQ
export const FAQSection = () => {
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

    return (
        <section className="py-20 gradient-bg-rose-gold">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                            Perguntas Frequentes
                        </h2>
                        <p className="text-xl text-gray-700">
                            Tire suas dúvidas sobre o Ressigniflix
                        </p>
                    </div>
                </ScrollReveal>

                <div className="max-w-4xl mx-auto space-y-6">
                    {faqs.map((faq, index) => (
                        <ScrollReveal key={index}>
                            <div className="bg-white p-6 rounded-2xl shadow-lg">
                                <h3 className="text-lg font-semibold text-black mb-3">
                                    {faq.pergunta}
                                </h3>
                                <p className="text-gray-700">
                                    {faq.resposta}
                                </p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
