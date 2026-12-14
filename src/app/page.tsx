"use client";

import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import AssistantChat from "./components/AssistantChat";
import BrandLogo from "./components/BrandLogo";
const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contacto", href: "#contactos" },
  { label: "Portal do Cliente", href: "/login" },
];

const heroSlides = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=85&w=2000",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=85&w=2000",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=2000",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=85&w=2000",
  "https://images.unsplash.com/photo-1461773518188-b3e86f98242f?q=85&w=2000",
];

export default function Home() {

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previousSlideIndex, setPreviousSlideIndex] = useState<number | null>(null);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Avança automaticamente para a próxima fotografia a cada 6 segundos.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setPreviousSlideIndex(currentSlide);
      setCurrentSlide((currentSlide + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(interval);
    }, [currentSlide]
  );

  // Mantém a fotografia anterior durante a animação.
  useEffect(() => {
    if (previousSlideIndex === null) return;

    const timeout = window.setTimeout(() => {
      setPreviousSlideIndex(null);
    }, 1100);

    return () => window.clearTimeout(timeout);
    }, [previousSlideIndex]
  );

  function goToNextSlide() {
    setPreviousSlideIndex(currentSlide);
    setCurrentSlide((currentSlide + 1) % heroSlides.length);
  }

  function goToPreviousSlide() {
    setPreviousSlideIndex(currentSlide);
    setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  }

  return (
    <main>
      <header className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
        <a href="#inicio" className="brand">
          <BrandLogo className="brand-logo" />
        </a>

        <nav id="primary-navigation" className={`nav-links ${isMenuOpen ? "is-open" : ""}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-nav-toggle"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <a href="#contactos" className="portal-button">
          Solicitar Consulta
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-slider">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-background ${
                index === currentSlide
                  ? "active"
                  : index === previousSlideIndex
                  ? "previous"
                  : ""
              }`}
              style={{
                backgroundImage: `url("${slide}")`,
              }}
            />
          ))}
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="hero-tag">
            ORBISNEX · CONSULTORIA EM ANGOLA
          </span>

          <h1>
            ORBISNEX
            <br />
            <span className="hero-subtitle">Consultoria inteligente para um futuro mais sólido.</span>
          </h1>

          <p>
            Soluções estratégicas em consultoria, contabilidade e gestão,
            para impulsionar o crescimento do seu negócio.
          </p>

          <div className="hero-actions">
            <a href="#servicos" className="primary-button">
              Conheça os nossos serviços <span>→</span>
            </a>

            <a href="#contactos" className="secondary-button">
              Solicitar Consulta
            </a>
          </div>

          <div className="hero-note">
            <span className="gold-line" />
            <span>Consultoria • Soluções • Resultados</span>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-carousel-controls">
            <button
              type="button"
              className="hero-arrow"
              onClick={goToPreviousSlide}
              aria-label="Fotografia anterior"
            >
              ‹
            </button>

            <span className="hero-counter">
              {String(currentSlide + 1).padStart(2, "0")}
              {" / "}
              {String(heroSlides.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              className="hero-arrow"
              onClick={goToNextSlide}
              aria-label="Próxima fotografia"
            >
              ›
            </button>
          </div>

          <span>JUNTOS, CONSTRUÍMOS GRANDES CONQUISTAS</span>
        </div>
      </section>

      {/* SECÇÃO NOSSOS SERVIÇOS */}
      <section className="services-section" id="servicos">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-tag">O QUE FAZEMOS</span>

            <h2>
              Soluções financeiras
              <span> para o seu negócio.</span>
            </h2>

            <p>
              Oferecemos soluções especializadas que ajudam empresas
              e empresários a compreender, organizar e melhorar
              a sua realidade financeira.
            </p>
          </div>

          <div className="services-grid">

            <article className="service-card">
              <div className="service-icon">01</div>
              <h3>Consultoria Financeira</h3>
              <p>
                Analisamos a situação financeira da sua empresa
                e apresentamos orientações estratégicas para
                melhorar a gestão e a tomada de decisões.
              </p>
              <a href="#contactos">Saber mais <span>→</span></a>
            </article>

            <article className="service-card">
              <div className="service-icon">02</div>
              <h3>Planeamento Financeiro</h3>
              <p>
                Desenvolvemos análises e planos financeiros
                que ajudam a definir objectivos e orientar
                o crescimento sustentável do negócio.
              </p>
              <a href="#contactos">Saber mais <span>→</span></a>
            </article>

            <article className="service-card">
              <div className="service-icon">03</div>
              <h3>Análise de Custos</h3>
              <p>
                Identificamos custos, avaliamos margens
                e analisamos a rentabilidade para apoiar
                decisões empresariais mais eficientes.
              </p>
              <a href="#contactos">Saber mais <span>→</span></a>
            </article>

            <article className="service-card">
              <div className="service-icon">04</div>
              <h3>Estudos de Viabilidade</h3>
              <p>
                Avaliamos projectos empresariais através
                de estudos económicos e financeiros,
                cenários e indicadores de viabilidade.
              </p>
              <a href="#contactos">Saber mais <span>→</span></a>
            </article>

            <article className="service-card">
              <div className="service-icon">05</div>
              <h3>Consultoria Fiscal</h3>
              <p>
                Apoiamos empresas na compreensão das suas
                obrigações fiscais e na organização
                do acompanhamento dos respectivos prazos.
              </p>
              <a href="#contactos">Saber mais <span>→</span></a>
            </article>

            <article className="service-card">
              <div className="service-icon">06</div>
              <h3>Diagnóstico Financeiro</h3>
              <p>
                Elaboramos avaliações da situação financeira
                da empresa, identificando riscos, oportunidades
                e áreas que necessitam de melhoria.
              </p>
              <a href="#contactos">Saber mais <span>→</span></a>
            </article>

          </div>

          <div className="services-footer">
            <p>
              Precisa de uma solução adaptada à realidade
              da sua empresa?
            </p>
            <a href="#contactos" className="services-button">
              Solicitar consultoria <span>→</span>
            </a>
          </div>

        </div>
      </section>

      {/* SECÇÃO DIFERENCIAIS E EXPERIÊNCIAS */}
      <section className="differentials-section" id="diferenciais">
        <div className="differentials-container">

          <div className="differentials-intro">
            <span className="section-tag">
              PORQUÊ ESCOLHER-NOS
            </span>

            <h2>
              Mais do que números,
              <span> soluções para o seu negócio.</span>
            </h2>

            <p>
              Acreditamos que uma boa decisão empresarial começa
              com informação financeira clara, análise rigorosa
              e orientação adequada.
            </p>

            <div className="differentials-image">
              <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=1200"
                alt="Equipa profissional reunida numa reunião empresarial"
              />
              <div className="image-caption">
                <span>CONSULTORIA ESTRATÉGICA</span>
                <p>Conhecimento que apoia decisões.</p>
              </div>
            </div>
          </div>

          <div className="differentials-content">

            <article className="differential-item">
              <span className="differential-number">01</span>
              <div>
                <h3>Resultados comprovados</h3>
                <p>
                  Analisamos a realidade financeira da empresa
                  para apoiar decisões alinhadas com os seus
                  objectivos e perspectivas de crescimento.
                </p>
              </div>
            </article>

            <article className="differential-item">
              <span className="differential-number">02</span>
              <div>
                <h3>Compromisso com o cliente</h3>
                <p>
                  Cada empresa possui características próprias.
                  Por isso, adaptamos o acompanhamento às
                  necessidades e aos desafios de cada cliente.
                </p>
              </div>
            </article>

            <article className="differential-item">
              <span className="differential-number">03</span>
              <div>
                <h3>Soluções inovadoras</h3>
                <p>
                  Trabalhamos com análise estruturada,
                  informação organizada e apresentação clara
                  dos resultados e recomendações.
                </p>
              </div>
            </article>

            <article className="differential-item">
              <span className="differential-number">04</span>
              <div>
                <h3>Profissionalismo e confiança</h3>
                <p>
                  Valorizamos a proximidade com os clientes,
                  o acompanhamento contínuo e a evolução
                  das soluções propostas.
                </p>
              </div>
            </article>

            <a href="#contactos" className="differentials-button">
              Trabalhe connosco <span>→</span>
            </a>

          </div>
        </div>
      </section>

      {/* SECÇÃO DEPOIMENTOS */}
      <section className="testimonials-section" id="depoimentos">
        <div className="section-container">

          <div className="section-heading testimonials-heading">
            <span className="section-tag">A CONFIANÇA DOS NOSSOS CLIENTES</span>

            <h2>
              Relações construídas
              <span> com confiança.</span>
            </h2>

            <p>
              Acreditamos que o sucesso de uma consultoria
              também se mede pela qualidade das relações
              e pelo valor que acrescenta aos seus clientes.
            </p>
          </div>

          <div className="testimonials-grid">

            <article className="testimonial-card">
              <div className="quote-symbol">“</div>

              <p>
                [Inserir testemunho]
              </p>

              <div className="testimonial-author">
                <div className="author-avatar">A</div>
                <div>
                  <h4>Cliente empresarial</h4>
                  <span>Testemunho a confirmar</span>
                </div>
              </div>
            </article>

            <article className="testimonial-card featured-testimonial">
              <div className="quote-symbol">“</div>

              <p>
                [Inserir testemunho]
              </p>

              <div className="testimonial-author">
                <div className="author-avatar">B</div>
                <div>
                  <h4>Cliente empresarial</h4>
                  <span>Testemunho a confirmar</span>
                </div>
              </div>
            </article>

            <article className="testimonial-card">
              <div className="quote-symbol">“</div>

              <p>
                [Inserir testemunho ]
              </p>

              <div className="testimonial-author">
                <div className="author-avatar">C</div>
                <div>
                  <h4>Cliente empresarial</h4>
                  <span>Testemunho a confirmar</span>
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* SECÇÃO PERGUNTAS FREQUENTES */}
      <section className="faq-section" id="perguntas-frequentes">
        <div className="faq-container">

          <div className="faq-heading">
            <span className="section-tag">ESCLAREÇA AS SUAS DÚVIDAS</span>

            <h2>
              Perguntas frequentes
              <span>.</span>
            </h2>

            <p>
              Reunimos algumas respostas para ajudar
              a compreender melhor os nossos serviços
              e a forma como trabalhamos.
            </p>
          </div>

          <div className="faq-list">

            <details className="faq-item">
              <summary>
                Que tipo de empresas podem contratar os nossos serviços?
                <span className="faq-icon">+</span>
              </summary>
              <p>
                Trabalhamos com empresas e empresários de
                diferentes sectores de actividade, adaptando
                os serviços à dimensão, realidade e necessidades
                de cada negócio.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                Como funciona o processo de consultoria financeira?
                <span className="faq-icon">+</span>
              </summary>
              <p>
                O processo começa com o contacto inicial e a
                identificação das necessidades da empresa.
                Posteriormente, são recolhidas e analisadas
                as informações necessárias, seguindo-se a
                preparação dos relatórios e recomendações.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                É possível contratar apenas um serviço específico?
                <span className="faq-icon">+</span>
              </summary>
              <p>
                Sim. Os serviços poderão ser contratados
                individualmente ou através de soluções de
                acompanhamento, conforme a necessidade
                identificada e as condições acordadas.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                Como posso solicitar uma consulta?
                <span className="faq-icon">+</span>
              </summary>
              <p>
                Pode utilizar o formulário de contacto,
                solicitar uma consulta através do website
                ou contactar directamente a nossa equipa.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                Os clientes têm acesso aos seus relatórios online?
                <span className="faq-icon">+</span>
              </summary>
              <p>
                Sim. A plataforma disponibilizará um portal
                privado onde os clientes autorizados poderão
                consultar e descarregar relatórios, documentos,
                gráficos e indicadores publicados pela equipa
                de consultoria.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                A consultoria substitui os serviços de contabilidade?
                <span className="faq-icon">+</span>
              </summary>
              <p>
                Não necessariamente. A consultoria financeira
                tem como foco a análise, interpretação e apoio
                à tomada de decisões. O âmbito dos serviços
                será definido em cada contratação.
              </p>
            </details>

          </div>

          <div className="faq-footer">
            <div>
              <h3>Ainda tem alguma dúvida?</h3>
              <p>A nossa equipa está disponível para ajudar.</p>
            </div>

            <a href="#contactos" className="faq-button">
              Fale connosco <span>→</span>
            </a>
          </div>

        </div>
      </section>

      {/* SECÇÃO CONTACTOS */}
      <section className="contact-section" id="contactos">
        <div className="contact-container">

          <div className="contact-information">

            <span className="section-tag">
              ESTAMOS AQUI PARA AJUDAR
            </span>

            <h2>
              Vamos conversar sobre
              <span> o futuro da sua empresa.</span>
            </h2>

            <p className="contact-description">
              Conte-nos quais são os desafios financeiros
              da sua empresa. A nossa equipa está preparada
              para compreender as suas necessidades e apresentar
              soluções adequadas.
            </p>

            <div className="contact-details">

              <div className="contact-detail">
                <div className="contact-detail-icon">01</div>
                <div>
                  <span>LOCALIZAÇÃO</span>
                  <p>Luanda, Angola</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">02</div>
                <div>
                  <span>TELEFONE</span>
                  <p>Contacto a definir</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">03</div>
                <div>
                  <span>EMAIL</span>
                  <p>Email institucional a definir</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">04</div>
                <div>
                  <span>HORÁRIO DE ATENDIMENTO</span>
                  <p>Segunda a Sexta-feira</p>
                </div>
              </div>

            </div>

            <div className="contact-highlight">
              <span>ORBISNEX</span>
              <p>
                Informação clara para decisões empresariais
                mais conscientes.
              </p>
            </div>

          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <span>FALE CONNOSCO</span>
              <h3>Solicite uma consultoria</h3>
              <p>
                Preencha os campos abaixo e partilhe
                connosco a sua necessidade.
              </p>
            </div>

            <ContactForm />

          </div>

        </div>
      </section>

      {/* SECÇÃO SOBRE NÓS */}
      <section className="about-section" id="sobre">
        <div className="about-container">

          <div className="about-image-area">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=85&w=1200"
                alt="Ambiente profissional de trabalho e consultoria"
              />
            </div>

            <div className="about-image-label">
              <span>ORBISNEX</span>
              <p>Compromisso com a excelência.</p>
            </div>

            <div className="about-decoration" />
          </div>

          <div className="about-content">
            <span className="section-tag">QUEM SOMOS</span>

            <h2>Quem Somos?</h2>

            <p className="about-lead">
              A Orbisnex é uma consultoria moderna e dinâmica,
              comprometida em oferecer soluções eficientes,
              com foco na excelência, inovação e no sucesso
              dos nossos clientes.
            </p>

            <p className="about-description">
              Através de análises estruturadas, informação
              organizada e acompanhamento profissional,
              procuramos contribuir para uma gestão mais
              eficiente, sustentável e orientada para resultados.
            </p>

            <div className="about-highlights">
              <div>
                <span>01</span>
                <p>Rigor na análise</p>
              </div>

              <div>
                <span>02</span>
                <p>Confiança nas relações</p>
              </div>

              <div>
                <span>03</span>
                <p>Orientação para resultados</p>
              </div>
            </div>

            <a href="#contactos" className="about-button">
              Saiba Mais <span>→</span>
            </a>
          </div>

        </div>

        <div className="about-values">
          <article className="about-value-card">
            <span className="value-number">01</span>
            <h3>Missão</h3>
            <p>
              Apoiar empresas e empresários através de
              serviços de consultoria financeira, promovendo
              análises rigorosas e decisões fundamentadas.
            </p>
          </article>

          <article className="about-value-card">
            <span className="value-number">02</span>
            <h3>Visão</h3>
            <p>
              Ser uma referência em consultoria financeira
              no mercado angolano, reconhecida pela qualidade,
              profissionalismo e confiança.
            </p>
          </article>

          <article className="about-value-card">
            <span className="value-number">03</span>
            <h3>Valores</h3>
            <p>
              Ética, transparência, responsabilidade,
              rigor profissional, inovação e compromisso
              com os nossos clientes.
            </p>
          </article>
        </div>
      </section>

      {/* SECÇÃO ESTRUTURA ORGANIZACIONAL */}
      <section className="organization-section" id="estrutura">
        <div className="organization-container">

          <div className="organization-heading">
            <span className="section-tag">A NOSSA ORGANIZAÇÃO</span>

            <h2>
              Uma estrutura orientada
              <span> para a excelência.</span>
            </h2>

            <p>
              Uma organização funcional, com áreas especializadas
              que trabalham de forma integrada para oferecer
              soluções financeiras de qualidade.
            </p>
          </div>

          <div className="organization-chart">

            {/* DIRECÇÃO GERAL */}
            <div className="org-top">
              <article className="org-card org-director">
                <div className="org-card-icon">DG</div>
                <div>
                  <span>DIRECÇÃO</span>
                  <h3>Direcção Geral</h3>
                  <p>Gestão e coordenação estratégica</p>
                </div>
              </article>
            </div>

            <div className="org-connector">
              <span />
            </div>

            {/* DEPARTAMENTOS */}
            <div className="org-departments">

              <article className="org-card">
                <div className="org-card-icon">01</div>
                <h3>Consultoria Financeira</h3>
                <p>
                  Análise financeira, diagnósticos,
                  planeamento e acompanhamento empresarial.
                </p>
              </article>

              <article className="org-card">
                <div className="org-card-icon">02</div>
                <h3>Consultoria Fiscal</h3>
                <p>
                  Acompanhamento das obrigações fiscais,
                  enquadramento e orientação tributária.
                </p>
              </article>

              <article className="org-card">
                <div className="org-card-icon">03</div>
                <h3>Estudos e Planeamento</h3>
                <p>
                  Estudos de viabilidade, análise de projectos
                  e planeamento estratégico.
                </p>
              </article>

              <article className="org-card">
                <div className="org-card-icon">04</div>
                <h3>Administração e Comercial</h3>
                <p>
                  Gestão administrativa, relacionamento
                  com clientes e desenvolvimento comercial.
                </p>
              </article>

              <article className="org-card">
                <div className="org-card-icon">05</div>
                <h3>Tecnologia e Sistemas</h3>
                <p>
                  Gestão da plataforma digital, sistemas,
                  segurança e suporte tecnológico.
                </p>
              </article>

            </div>

          </div>

        </div>
      </section>

      <section className="brand-statement" aria-label="Mensagem institucional">
        <div>
          <span className="section-tag">ORBISNEX</span>
          <h2>Juntos, construímos grandes conquistas.</h2>
        </div>
        <a href="#contactos" className="primary-button">
          Fale Connosco <span>→</span>
        </a>
      </section>

      <footer className="site-footer" id="rodape">
        <div className="footer-container">

          <div className="footer-brand">
            <a href="#inicio" className="footer-logo">
              <BrandLogo appearance="light" className="footer-brand-logo" />
            </a>

            <p>
              Soluções estratégicas de consultoria financeira,
              para empresas e empresários em Angola.
            </p>
          </div>

          <div className="footer-column">
            <h3>Navegação</h3>
            <a href="#inicio">Início</a>
            <a href="#servicos">Nossos serviços</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#sobre">Sobre nós</a>
            <a href="#estrutura">Estrutura organizacional</a>
          </div>

          <div className="footer-column">
            <h3>Serviços</h3>
            <a href="#servicos">Consultoria financeira</a>
            <a href="#servicos">Planeamento financeiro</a>
            <a href="#servicos">Análise de custos</a>
            <a href="#servicos">Estudos de viabilidade</a>
            <a href="#servicos">Consultoria fiscal</a>
            <a href="#servicos">Diagnóstico empresarial</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Contactos</h3>
            <p>Luanda, Angola</p>
            <p>Telefone: A definir</p>
            <p>Email: A definir</p>
            <a href="#contactos" className="footer-contact-link">
              Fale connosco
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Orbisnex.
            Todos os direitos reservados.
          </p>
          <p>Angola | Soluções financeiras para empresas</p>
        </div>
      </footer>

      <AssistantChat />

    </main>
  );
}
