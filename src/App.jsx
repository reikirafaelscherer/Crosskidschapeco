import React, { useRef, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { MessageCircle, Phone, MapPin, Calendar, DollarSign, Image as ImageIcon } from 'lucide-react';
import crosskidsLogo from './assets/crosskids-logo-original.jpeg';
import heroVideo from './assets/crosskids-hero-video.mp4';
import instagramImage1 from './assets/instagram_post_atencao.jpeg';
import instagramImage2 from './assets/instagram_post_3k_seguidores.jpeg';
import instagramImage3 from './assets/instagram_post_dia_criancas.jpeg';
import instagramImage4 from './assets/instagram_post_3k_seguidores_2.jpeg';
import instagramImage5 from './assets/instagram_post_dia_criancas_2.jpeg';
import instagramImage6 from './assets/instagram_post_dia_criancas_3.jpeg';
import instagramImage7 from './assets/instagram_post_sorteio_dia_criancas.jpeg';
import instagramImage8 from './assets/instagram_post_muita_diversao.jpeg';
import instagramImage9 from './assets/instagram_post_atencao_2.jpeg';
import instagramImage10 from './assets/instagram_post_dia_criancas_4.png';
import instagramImage11 from './assets/instagram_post_diversao_garantida.jpeg';
import instagramImage12 from './assets/instagram_post_3k_seguidores.jpeg';
import instagramImage13 from './assets/instagram_post_dia_criancas.jpeg';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const homeRef = useRef(null);
  const sobreRef = useRef(null);
  const atividadesRef = useRef(null);
  const precosRef = useRef(null);
  const aniversarioRef = useRef(null);
  const localizacaoRef = useRef(null);
  const contatoRef = useRef(null);
  const galeriaRef = useRef(null);

  const scrollToSection = (sectionId) => {
    let ref;
    switch (sectionId) {
      case 'home': ref = homeRef; break;
      case 'sobre': ref = sobreRef; break;
      case 'atividades': ref = atividadesRef; break;
      case 'precos': ref = precosRef; break;
      case 'aniversario': ref = aniversarioRef; break;
      case 'localizacao': ref = localizacaoRef; break;
      case 'contato': ref = contatoRef; break;
      case 'galeria': ref = galeriaRef; break;
      default: break;
    }
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const galleryImages = [
    { src: instagramImage1, alt: 'Aviso importante sobre funcionamento' },
    { src: instagramImage2, alt: 'Comemoração de 3K seguidores' },
    { src: instagramImage3, alt: 'Celebração do Dia das Crianças' },
    { src: instagramImage4, alt: 'Comemoração de 3K seguidores 2' },
    { src: instagramImage5, alt: 'Celebração do Dia das Crianças 2' },
    { src: instagramImage6, alt: 'Celebração do Dia das Crianças 3' },
    { src: instagramImage7, alt: 'Sorteio Dia das Crianças' },
    { src: instagramImage8, alt: 'Muita diversão garantida' },
    { src: instagramImage9, alt: 'Aviso importante - Horário especial' },
    { src: instagramImage10, alt: 'Diversão especial Dia das Crianças' },
    { src: instagramImage11, alt: 'Diversão garantida para todos' },
    { src: instagramImage12, alt: 'Celebrando nossos seguidores' },
    { src: instagramImage13, alt: 'Momentos especiais no Dia das Crianças' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-800 to-orange-600 text-white font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-purple-900 bg-opacity-80 backdrop-blur-sm shadow-lg z-50 flex justify-between items-center px-8 py-4">
        <div className="flex items-center space-x-4">
          <img src={crosskidsLogo} alt="Cross Kids Chapecó Logo" className="h-12 w-12 rounded-full" />
          <h1 className="text-2xl font-bold text-white">Cross Kids Chapecó</h1>
        </div>
        

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-lg">
          <a onClick={() => scrollToSection('home')} className="hover:text-yellow-400 transition duration-300 cursor-pointer">Início</a>
          <a onClick={() => scrollToSection('sobre')} className="hover:text-yellow-400 transition duration-300 cursor-pointer">Sobre</a>
          <a onClick={() => scrollToSection('aniversario')} className="hover:text-yellow-400 transition duration-300 cursor-pointer">Aniversários</a>
          <a onClick={() => scrollToSection('galeria')} className="hover:text-yellow-400 transition duration-300 cursor-pointer">Galeria do Insta</a>
          <a onClick={() => scrollToSection('localizacao')} className="hover:text-yellow-400 transition duration-300 cursor-pointer">Localização</a>
          <a onClick={() => scrollToSection('contato')} className="hover:text-yellow-400 transition duration-300 cursor-pointer">Contato</a>
        </nav>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMobileMenu} className="text-white focus:outline-none">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </header>
      
      {/* Mobile Menu Content */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-0 w-full bg-purple-900 bg-opacity-95 shadow-lg z-40 py-4 px-8 flex flex-col space-y-4 items-center">
          <a onClick={() => { scrollToSection('home'); toggleMobileMenu(); }} className="text-white hover:text-yellow-400 transition duration-300 cursor-pointer">Início</a>
          <a onClick={() => { scrollToSection('sobre'); toggleMobileMenu(); }} className="text-white hover:text-yellow-400 transition duration-300 cursor-pointer">Sobre</a>
          <a onClick={() => { scrollToSection('aniversario'); toggleMobileMenu(); }} className="text-white hover:text-yellow-400 transition duration-300 cursor-pointer">Aniversários</a>
          <a onClick={() => { scrollToSection('galeria'); toggleMobileMenu(); }} className="text-white hover:text-yellow-400 transition duration-300 cursor-pointer">Galeria do Insta</a>
          <a onClick={() => { scrollToSection('localizacao'); toggleMobileMenu(); }} className="text-white hover:text-yellow-400 transition duration-300 cursor-pointer">Localização</a>
          <a onClick={() => { scrollToSection('contato'); toggleMobileMenu(); }} className="text-white hover:text-yellow-400 transition duration-300 cursor-pointer">Contato</a>
        </div>
      )}

      {/* Hero Section */}
      <section ref={homeRef} className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <video autoPlay loop muted className="absolute z-0 w-full h-full object-cover">
          <source src={heroVideo} type="video/mp4" />
          Seu navegador não suporta a tag de vídeo.
        </video>
        <div className="relative z-10 bg-black bg-opacity-50 p-10 rounded-lg max-w-4xl mx-auto">
          <h2 className="text-6xl font-extrabold mb-4 leading-tight">A Aventura Começa Aqui!</h2>
          <p className="text-2xl mb-8">Pista de mini quadriciclos para crianças em Chapecó.</p>
          <div className="flex justify-center space-x-4">
            <Button
              variant="default"
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 px-8 py-6 text-lg font-bold"
              onClick={() => window.open('https://wa.me/message/UZE33BDYQOS7F1', '_blank')}
            >
              <MessageCircle className="mr-2" size={20} />
              Agende sua Aventura
            </Button>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section ref={sobreRef} className="py-20 px-8 bg-gray-900 bg-opacity-70">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Sobre o Cross Kids Chapecó</h2>
          <p className="text-xl leading-relaxed mb-6">
            No Cross Kids Chapecó, a diversão e a aventura se encontram em nossa pista de mini quadriciclos especialmente projetada para crianças! Oferecemos um ambiente seguro e emocionante onde os pequenos pilotos podem experimentar a emoção de dirigir, desenvolver suas habilidades motoras e criar memórias inesquecíveis.
          </p>
          <p className="text-xl leading-relaxed">
            Nossa equipe é dedicada a garantir a segurança e a alegria de cada criança, proporcionando uma experiência única e cheia de adrenalina controlada. Venha nos visitar e deixe seus filhos embarcarem nesta aventura sobre rodas!
          </p>
        </div>
      </section>

      {/* Atividades Section */}
      <section ref={atividadesRef} className="py-20 px-8 bg-gray-800 bg-opacity-70">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Nossas Atividades</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-purple-800 text-white border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">Pista de Mini Quadriciclos</CardTitle>
              </CardHeader>
              <CardContent className="text-lg">
                Nossa pista é segura e desafiadora, perfeita para crianças de todas as idades experimentarem a emoção de pilotar mini quadriciclos. Equipamentos de segurança inclusos.
              </CardContent>
            </Card>
            <Card className="bg-orange-700 text-white border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">Aulas e Treinamento</CardTitle>
              </CardHeader>
              <CardContent className="text-lg">
                Oferecemos sessões de treinamento para iniciantes, garantindo que todas as crianças se sintam confiantes e seguras ao pilotar nossos veículos.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Preços Section */}
      <section ref={precosRef} className="py-20 px-8 bg-gray-900 bg-opacity-70">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Nossos Preços</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-purple-800 text-white border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">Sessão de 20 Minutos</CardTitle>
              </CardHeader>
              <CardContent className="text-lg flex flex-col items-center">
                <DollarSign size={48} className="mb-4 text-yellow-400" />
                <p className="text-4xl font-bold">R$ 50,00</p>
                <p className="text-lg">Ideal para uma primeira experiência!</p>
              </CardContent>
            </Card>
            <Card className="bg-orange-700 text-white border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">Sessão de 40 Minutos</CardTitle>
              </CardHeader>
              <CardContent className="text-lg flex flex-col items-center">
                <DollarSign size={48} className="mb-4 text-yellow-400" />
                <p className="text-4xl font-bold">R$ 85,00</p>
                <p className="text-lg">Mais tempo para diversão e aventura!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Aniversários Section */}
      <section ref={aniversarioRef} className="py-20 px-8 bg-gray-800 bg-opacity-70">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Aniversários no Cross Kids</h2>
          <p className="text-xl leading-relaxed mb-6">
            Celebre o aniversário do seu filho de uma forma inesquecível no Cross Kids Chapecó! Oferecemos pacotes especiais para festas infantis, garantindo muita diversão e aventura para o aniversariante e seus convidados.
          </p>
          <p className="text-xl leading-relaxed">
            Nossos pacotes incluem acesso exclusivo à pista de mini quadriciclos, equipamentos de segurança, e a opção de personalizar a festa com temas e decorações. Entre em contato para mais informações e para reservar a data da sua festa!
          </p>
          <Button
            variant="default"
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 px-8 py-6 text-lg font-bold mt-8"
            onClick={() => window.open('https://wa.me/message/UZE33BDYQOS7F1', '_blank')}
          >
            <Calendar className="mr-2" size={20} />
            Agende o Aniversário
          </Button>
        </div>
      </section>

      {/* Galeria Section */}
      <section ref={galeriaRef} className="py-20 px-8 bg-gray-900 bg-opacity-70">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Nossa Galeria de Aventuras</h2>
          <p className="text-xl leading-relaxed mb-12">
            Confira alguns momentos de pura diversão e adrenalina na pista do Cross Kids Chapecó!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative overflow-hidden rounded-lg shadow-lg group">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-lg font-semibold text-center p-4">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
          <Button
            variant="default"
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 px-8 py-6 text-lg font-bold mt-12"
            onClick={() => window.open('https://www.instagram.com/crosskidschapeco/', '_blank')}
          >
            <ImageIcon className="mr-2" size={20} />
            Veja Mais no Instagram
          </Button>
        </div>
      </section>

      {/* Localização Section */}
      <section ref={localizacaoRef} className="py-20 px-8 bg-gray-800 bg-opacity-70">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Onde Estamos</h2>
          <p className="text-xl leading-relaxed mb-6">
            Estamos localizados em Chapecó, prontos para receber você e sua família para uma aventura inesquecível!
          </p>
          <div className="flex justify-center mb-8">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.839210060961!2d-52.61899298493669!3d-27.09100098066128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e4b5a0f0b0b0b1%3A0x123456789abcdef0!2sChapec%C3%B3%2C%20SC!5e0!3m2!1spt-BR!2sbr!4v1678901234567!5m2!1spt-BR!2sbr"
              width="800"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg shadow-lg"
            ></iframe>
          </div>
          <Button
            variant="default"
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 px-8 py-6 text-lg font-bold"
            onClick={() => window.open('https://www.google.com/maps/search/Cross+Kids+Chapec%C3%B3', '_blank')}
          >
            <MapPin className="mr-2" size={20} />
            Ver no Mapa
          </Button>
        </div>
      </section>

      {/* Contato Section */}
      <section ref={contatoRef} className="py-20 px-8 bg-gray-900 bg-opacity-70">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Entre em Contato</h2>
          <p className="text-xl leading-relaxed mb-8">
            Tem alguma dúvida ou quer agendar uma sessão? Fale conosco!
          </p>
          <div className="flex justify-center space-x-8">
            <Button
              variant="default"
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 px-8 py-6 text-lg font-bold"
              onClick={() => window.open('https://wa.me/message/UZE33BDYQOS7F1', '_blank')}
            >
              <MessageCircle className="mr-2" size={20} />
              WhatsApp
            </Button>
            <Button
              variant="default"
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 px-8 py-6 text-lg font-bold"
              onClick={() => window.open('tel:+5549999999999')}
            >
              <Phone className="mr-2" size={20} />
              Ligar Agora
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 bg-purple-900 text-center text-gray-300">
        <p>&copy; {new Date().getFullYear()} Cross Kids Chapecó. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;


