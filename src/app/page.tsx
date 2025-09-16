'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CursoCompletoSection,
  ModulosSection,
  EspecialistasSection,
  CallToActionSection,
  BeneficiosSection,
  ScrollReveal
} from '../components/Sections';
import { CarouselModulos } from '../components/CarouselModulos';
import { PlanosSection } from '../components/PlanosSection';
import { FAQSection } from '../components/FAQSection';
import { Footer } from '../components/Footer';

// Componente Hero
const HeroSection = () => (
  <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-white relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
    <div className="container mx-auto px-4 text-center relative z-10">
      <ScrollReveal>
        <h1 className="text-4xl md:text-6xl font-bold text-black-dark mb-6 animate-fadeInUp text-shadow">
          Liberte-se da Falta de Libido, insônia, fogachos e sintomas de climatério e menopausa
        </h1>
      </ScrollReveal>

      <ScrollReveal>
        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto animate-fadeInUp">
          Em único aplicativo, tudo o que você precisa para acabar com os sintomas e ter a sua vida de volta.
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mb-8">
          <a href="#planos" className="btn-primary text-xl px-12 py-4 animate-pulse-custom">
            TOQUE AQUI E GARANTA SEU ACESSO
          </a>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <p className="text-lg text-gray-600 mb-4">
          Por apenas <span className="font-bold text-2xl text-gradient">R$49,90</span> por mês no plano anual
        </p>
      </ScrollReveal>
    </div>
  </section>
);

// Componente Como Funciona
const ComoFuncionaSection = () => {
  const passos = [
    {
      numero: "01",
      titulo: "Você assina o Ressigniflix aqui por esta página",
      descricao: "Clique em um dos botões desta página e assine o Ressigniflix escolhendo o plano que quiser, mas recomendamos o plano anual, pois você divide em 12x sem juros no cartão."
    },
    {
      numero: "02",
      titulo: "Você baixa o APP pelas lojas oficiais",
      descricao: "Procure por Ressigniflix na Apple Store ou Google Play e baixe o aplicativo. Você também pode clicar nos ícones de download do app no rodapé desta página."
    },
    {
      numero: "03",
      titulo: "Assista todas as aulas gravadas e todos os conteúdos disponíveis",
      descricao: "Você pode estudar o Método Ressignifique no seu tempo, na hora que quiser, de onde estiver e como quiser. Mas recomendamos que siga a ordem dos conteúdos disponibilizados no aplicativo."
    },
    {
      numero: "04",
      titulo: "Tenha uma verdadeira comunidade em mãos",
      descricao: "A comunidade exclusiva do Ressigniflix foi criada para você compartilhar com as outras ressignificadas as suas experiências, conquistas, melhorias, dúvidas, novidades, e tudo mais o que quiser."
    }
  ];

  return (
    <section className="py-20 gradient-bg-rose-gold">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Como funciona o Ressigniflix?
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto space-y-12">
          {passos.map((passo, index) => (
            <ScrollReveal key={index}>
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-yellow-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {passo.numero}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-black mb-3">
                    {passo.titulo}
                  </h3>
                  <p className="text-gray-700">
                    {passo.descricao}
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

// Componente Vídeos
const VideosSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            O método que ressignificou a menopausa de mais de 20.000 mulheres!
          </h2>
          <p className="text-xl text-gray-600">
            8 Vídeos no YouTube
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }, (_, index) => (
          <ScrollReveal key={index}>
            <div className="card-hover bg-gray-100 rounded-lg p-6 text-center">
              <div className="w-full h-48 bg-gray-300 rounded-lg flex items-center justify-center mb-4">
                <span className="text-gray-500">▶</span>
              </div>
              <h3 className="font-semibold text-black">
                Vídeo {index + 1}
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                [Espaço para vídeo do YouTube]
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

// Componente Sobre a Dra. Beatriz
const SobreDraBeatrizSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              A Dra. Beatriz Tupinambá é quem irá guiar você para a sua melhor fase!
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="text-center lg:text-left">
              <div className="w-64 h-64 bg-gray-200 rounded-full mx-auto lg:mx-0 mb-8 flex items-center justify-center">
                <span className="text-gray-500">[Espaço para foto da Dra. Beatriz]</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="space-y-6">
              <p className="text-lg text-gray-700">
                A Dra Beatriz Tupinambé a idealizadora do Método Ressignifique a Menopausa e Climatério, com milhares de alunas no Brasil inteiro e exterior.
              </p>
              <p className="text-lg text-gray-700">
                Médica ginecologista, CRM: 52829625 com especialização em Medicina Ortomolecular, Reprodução Humana, Ciências da Longevidade Humana e Modulação Hormonal.
              </p>
              <p className="text-lg text-gray-700">
                Além disso, ministra aulas na Pós-Graduação de Ginecologia Endócrina da Universidade do Rio de Janeiro – Unirio, na disciplina Climatério e Menopausa.
              </p>
              <p className="text-lg text-gray-700">
                Depois de longos anos de estudos científicos e prática clínica, decidiu dividir o conhecimento sobre saúde feminina com o maior número de mulheres possível, para que você tenha autonomia e não fique refém de informações sem embasamento e mitos que te impedem de viver a sua melhor fase.
              </p>

              <div className="pt-6">
                <a href="#planos" className="btn-primary">
                  Quero assinar o Ressigniflix, agora!
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-rose-100 to-yellow-100 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-black mb-2">Dra. Beatriz Tupinambá</h3>
              <p className="text-lg text-gray-700">Ginecologista Especialista</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

// Componente Suporte
const SuporteSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Fale com o Suporte
          </h2>
          <p className="text-xl text-gray-600">
            Se precisar de alguma ajuda, estamos aqui para você
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <ScrollReveal>
            <div className="text-center p-8 bg-gradient-to-br from-rose-50 to-yellow-50 rounded-2xl">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">
                ATENDIMENTO POR WHATSAPP
              </h3>
              <a href="https://wa.me/5519981667587" className="text-rose-600 font-medium hover:underline">
                Clique no número: (19) 98166-7587
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="text-center p-8 bg-gradient-to-br from-rose-50 to-yellow-50 rounded-2xl">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">✉️</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">
                ATENDIMENTO POR EMAIL
              </h3>
              <a href="mailto:suporte@ressignifiqueamenopausa.com" className="text-rose-600 font-medium hover:underline">
                Mande um e-mail agora para: suporte@ressignifiqueamenopausa.com
              </a>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="text-center p-8 bg-gray-50 rounded-2xl">
            <h3 className="text-lg font-semibold text-black mb-4">
              Estes são os números da nossa equipe comercial oficial do aplicativo ressigniflix. Não confie em nenhum outro contato que não esteja abaixo.
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center">
                <p className="font-semibold text-black">(19) 98166-7587</p>
                <p className="text-gray-600">Suporte Oficial</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-black">(19) 99799-4225</p>
                <p className="text-gray-600">Atendimento</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <CursoCompletoSection />
      <CarouselModulos />
      <EspecialistasSection />
      <CallToActionSection />
      <BeneficiosSection />
      <ComoFuncionaSection />
      <VideosSection />
      <PlanosSection />
      <SobreDraBeatrizSection />
      <FAQSection />
      <SuporteSection />
      <Footer />
    </main>
  );
}
