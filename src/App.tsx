import React, { useState, useEffect } from 'react';
import { 
  Plane, 
  Hotel, 
  Package, 
  Bus, 
  Car, 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  MapPinIcon,
  Instagram,
  Facebook,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const whatsappMessage = `Olá CandTur! Gostaria de uma cotação.\n\n` +
      `*Dados do Contato:*\n` +
      `*Nome:* ${data.nome}\n` +
      `*WhatsApp:* ${data.whatsapp}\n` +
      `*E-mail:* ${data.email}\n\n` +
      `*Detalhes da Viagem:*\n` +
      `*Serviço Desejado:* ${data.servico}\n` +
      `*Destino:* ${data.destino}\n` +
      `*Período:* ${data.periodo}\n` +
      `*Observações:* ${data.observacoes || 'Nenhuma'}`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=5521975278696&text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Botão CTA Fixo */}
      <button
        onClick={() => scrollToSection('cotacao')}
        className="fixed bottom-6 right-6 z-50 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 animate-pulse"
      >
        Solicite sua Cotação
      </button>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center">
                <Plane className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-800">CandTur</h1>
                <p className="text-xs text-gray-600">VIAGENS E EXPERIÊNCIAS</p>
              </div>
            </div>

            {/* Menu Desktop */}
            <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
              <li><button onClick={() => scrollToSection('inicio')} className="hover:text-orange-500 transition duration-300">Início</button></li>
              <li><button onClick={() => scrollToSection('servicos')} className="hover:text-orange-500 transition duration-300">Serviços</button></li>
              <li><button onClick={() => scrollToSection('pacotes')} className="hover:text-orange-500 transition duration-300">Pacotes</button></li>
              <li><button onClick={() => scrollToSection('sobre')} className="hover:text-orange-500 transition duration-300">Sobre Nós</button></li>
              <li><button onClick={() => scrollToSection('cotacao')} className="hover:text-orange-500 transition duration-300">Cotação</button></li>
              <li><button onClick={() => scrollToSection('contato')} className="hover:text-orange-500 transition duration-300">Contato</button></li>
            </ul>

            {/* Menu Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>

          {/* Menu Mobile */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t">
              <ul className="space-y-4 text-center">
                <li><button onClick={() => scrollToSection('inicio')} className="block w-full py-2 hover:text-orange-500 transition duration-300">Início</button></li>
                <li><button onClick={() => scrollToSection('servicos')} className="block w-full py-2 hover:text-orange-500 transition duration-300">Serviços</button></li>
                <li><button onClick={() => scrollToSection('pacotes')} className="block w-full py-2 hover:text-orange-500 transition duration-300">Pacotes</button></li>
                <li><button onClick={() => scrollToSection('sobre')} className="block w-full py-2 hover:text-orange-500 transition duration-300">Sobre Nós</button></li>
                <li><button onClick={() => scrollToSection('cotacao')} className="block w-full py-2 hover:text-orange-500 transition duration-300">Cotação</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="block w-full py-2 hover:text-orange-500 transition duration-300">Contato</button></li>
              </ul>
            </div>
          )}
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="inicio"
          className="min-h-screen flex items-center justify-center relative"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url("https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=1920")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Viajar é viver experiências.<br />
              <span className="text-orange-500">Descubra o mundo</span> com a CandTur.
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">A luz que guia suas viagens</p>
            <button
              onClick={() => scrollToSection('cotacao')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Monte seu Pacote
            </button>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="py-20 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-blue-800 mb-4">Nossos Serviços</h2>
              <p className="text-gray-600 text-lg">Soluções completas para sua viagem dos sonhos</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[
                { icon: Plane, title: 'Passagens Aéreas', desc: 'Encontre as melhores rotas e preços para o seu destino' },
                { icon: Hotel, title: 'Hospedagem', desc: 'Hotéis e resorts para todos os gostos e orçamentos' },
                { icon: Package, title: 'Pacotes Completos', desc: 'Tudo em um só lugar: aéreo, hotel, transfers e passeios' },
                { icon: Bus, title: 'Ônibus & Traslados', desc: 'Conforto e segurança para chegar ao seu destino' },
                { icon: Car, title: 'Aluguel de Carros', desc: 'Liberdade para explorar seu roteiro no seu próprio ritmo' },
                { icon: Shield, title: 'Seguro Viagem', desc: 'Viaje com tranquilidade e a proteção que você merece' },
                { icon: MapPin, title: 'Roteiros Personalizados', desc: 'Criação de roteiros sob medida para sua experiência única' }
              ].map((service, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <service.icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pacotes em Destaque */}
        <section id="pacotes" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-blue-800 mb-4">Pacotes em Destaque</h2>
              <p className="text-gray-600 text-lg">Ofertas especiais para destinos incríveis</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  name: 'Pucón, Chile', 
                  price: 'R$ 10.155,52', 
                  image: 'https://images.pexels.com/photos/3601094/pexels-photo-3601094.jpeg?auto=compress&cs=tinysrgb&w=600'
                },
                { 
                  name: 'Gramado, Brasil', 
                  price: 'R$ 1.800', 
                  image: 'https://images.pexels.com/photos/2549018/pexels-photo-2549018.jpeg?auto=compress&cs=tinysrgb&w=600'
                },
                { 
                  name: 'Cancún, México', 
                  price: 'R$ 3.200', 
                  image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=600'
                }
              ].map((pacote, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <img src={pacote.image} alt={pacote.name} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-blue-800 mb-2">{pacote.name}</h3>
                    <p className="text-orange-600 text-xl font-bold mb-4">A partir de {pacote.price}</p>
                    <button
                      onClick={() => scrollToSection('cotacao')}
                      className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-full transition duration-300"
                    >
                      Solicitar Cotação
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formulário de Cotação */}
        <section id="cotacao" className="py-20 bg-gradient-to-r from-blue-800 to-blue-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-blue-800 mb-4">Solicite sua Cotação</h2>
                <p className="text-gray-600 text-lg">Preencha os dados abaixo e nossa equipe entrará em contato</p>
              </div>

              <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="nome" className="block text-gray-700 font-semibold mb-2">Nome Completo *</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label htmlFor="whatsapp" className="block text-gray-700 font-semibold mb-2">WhatsApp *</label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">E-mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="servico" className="block text-gray-700 font-semibold mb-2">Serviço Desejado *</label>
                  <select
                    id="servico"
                    name="servico"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="Passagens Aéreas">Passagens Aéreas</option>
                    <option value="Hospedagem">Hospedagem</option>
                    <option value="Pacotes Completos">Pacotes Completos</option>
                    <option value="Aluguel de Carros">Aluguel de Carros</option>
                    <option value="Ônibus & Traslados">Ônibus & Traslados</option>
                    <option value="Seguro Viagem">Seguro Viagem</option>
                    <option value="Roteiros Personalizados">Roteiros Personalizados</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="destino" className="block text-gray-700 font-semibold mb-2">Destino de Interesse *</label>
                  <input
                    type="text"
                    id="destino"
                    name="destino"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label htmlFor="periodo" className="block text-gray-700 font-semibold mb-2">Período da Viagem *</label>
                  <input
                    type="text"
                    id="periodo"
                    name="periodo"
                    required
                    placeholder="Ex: Março de 2025"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="observacoes" className="block text-gray-700 font-semibold mb-2">Observações</label>
                  <textarea
                    id="observacoes"
                    name="observacoes"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Conte-nos mais sobre sua viagem..."
                  ></textarea>
                </div>

                <div className="md:col-span-2 text-center">
                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Enviar Solicitação
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Sobre Nós */}
        <section id="sobre" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold text-blue-800 mb-6">Sobre Nós</h2>
                  <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                    <p>
                      A <strong>CandTur Viagens e Experiências</strong> é uma agência de turismo online 
                      registrada no Cadastur (CNPJ: 53.606.310/0001-10). Trabalhamos com passagens aéreas, 
                      hospedagens, pacotes completos, aluguel de carros, ônibus e seguros viagem, sempre 
                      com atendimento personalizado.
                    </p>
                    <p>
                      Nosso compromisso é transformar cada viagem em uma experiência única, segura e inesquecível. 
                      Acreditamos que viajar é mais que se deslocar - é descobrir, aprender e criar memórias 
                      que duram para sempre.
                    </p>
                    <p className="font-semibold text-orange-600">
                      "A luz que guia suas viagens"
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-white p-8 rounded-xl shadow-lg">
                    <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-12 h-12 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-blue-800 mb-2">Certificado Cadastur</h3>
                    <p className="text-gray-600 mb-4">Agência oficialmente registrada</p>
                    <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white p-4 rounded-lg">
                      <p className="font-bold">CNPJ: 53.606.310/0001-10</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="py-20 bg-blue-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Entre em Contato</h2>
              <p className="text-blue-200 text-lg">Estamos aqui para realizar a viagem dos seus sonhos</p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-blue-800 mb-6">Fale Conosco</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="font-semibold text-gray-800">WhatsApp/Telefone</p>
                      <p className="text-gray-600">(21) 97527-8696</p>
                      <p className="text-gray-600">(21) 97456-1732</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-6 h-6 text-red-500" />
                    <div>
                      <p className="font-semibold text-gray-800">E-mail</p>
                      <p className="text-gray-600">contato@candtur.com.br</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPinIcon className="w-6 h-6 text-blue-500 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Endereço</p>
                      <p className="text-gray-600">Rua Iriquitiá, 145 – Casa 11101</p>
                      <p className="text-gray-600">Taquara, Rio de Janeiro – RJ</p>
                      <p className="text-gray-600">CEP 22273-015</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-blue-800 mb-6">Redes Sociais</h3>
                <p className="text-gray-600 mb-6">Acompanhe nossas dicas de viagem e promoções exclusivas</p>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-full hover:scale-110 transition-all duration-300"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="bg-blue-600 text-white p-4 rounded-full hover:scale-110 transition-all duration-300"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <Plane className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">CandTur</h1>
                  <p className="text-sm text-blue-200">VIAGENS E EXPERIÊNCIAS</p>
                </div>
              </div>
              <p className="text-sm text-blue-200 mb-2">
                Agência de Turismo cadastrada no Cadastur
              </p>
              <p className="text-sm text-blue-200">
                CNPJ: 53.606.310/0001-10
              </p>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-blue-200">
                © 2025 CandTur Viagens e Experiências
              </p>
              <p className="text-sm text-blue-200">
                Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;