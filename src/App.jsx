import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Heart, Scissors, Bath, ShoppingBag, Phone, Mail, MapPin, Star } from 'lucide-react'
import happyPetsImg from './assets/happy-pets.png'
import petGroomingImg from './assets/pet-grooming.jpg'
import petFoodImg from './assets/pet-food.jpg'
import racaoImg from './assets/racaopremium.png'
import tosaImg from './assets/tosa.png'
import banhoImg from './assets/banho.png'
import brinquedosImg from './assets/brinquedos.png'
import produtosImg from './assets/produtos.png'
import clientefelizImg from './assets/clientefeliz.png'
import tosaproImg from './assets/tosapro.png'
import alimentacaoImg from './assets/alimentacao.png'
import saudeImg from './assets/saude.png'
import relaxImg from './assets/relax.png'
import nuticaoImg from './assets/nuticao.png'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    newsletter: false
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      newsletter: false
    })
  }

  const products = [
    {
      id: 1,
      name: 'Ração Premium',
      category: 'ração',
      description: 'Ração premium para cães e gatos com ingredientes de alta qualidade.',
      image: racaoImg,
      price: 'A partir de R$ 45,00'
    },
    {
      id: 2,
      name: 'Tosa Especializada',
      category: 'tosa',
      description: 'Serviço profissional de tosa com técnicas avançadas.',
      image: tosaImg,
      price: 'A partir de R$ 35,00'
    },
    {
      id: 3,
      name: 'Banho Relaxante',
      category: 'limpeza',
      description: 'Banho completo com produtos de qualidade e carinho especial.',
      image: banhoImg,
      price: 'A partir de R$ 25,00'
    },
    {
      id: 4,
      name: 'Brinquedos Interativos',
      category: 'outros',
      description: 'Brinquedos que estimulam a mente e o corpo do seu pet.',
      image: brinquedosImg,
      price: 'A partir de R$ 15,00'
    },
    {
      id: 5,
      name: 'Produtos de Higiene',
      category: 'limpeza',
      description: 'Shampoos, condicionadores e produtos de cuidado.',
      image: produtosImg,
      price: 'A partir de R$ 20,00'
    }
  ]

  const galleryImages = [
    { id: 1, src: clientefelizImg, alt: 'Cão e gato felizes', caption: 'Nossos clientes sempre saem felizes!' },
    { id: 2, src: tosaproImg, alt: 'Tosa profissional', caption: 'Tosa profissional com muito carinho' },
    { id: 3, src: alimentacaoImg, alt: 'Alimentação saudável', caption: 'Alimentação balanceada para seu pet' },
    { id: 4, src: saudeImg, alt: 'Pets saudáveis', caption: 'Saúde e bem-estar em primeiro lugar' },
    { id: 5, src: relaxImg, alt: 'Banho relaxante', caption: 'Momentos de relaxamento e cuidado' },
    { id: 6, src: nuticaoImg, alt: 'Nutrição premium', caption: 'Nutrição de qualidade para uma vida longa' }
  ]

  const renderHome = () => (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative bg-gradient-to-br from-green-50 to-green-100 py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-emerald-400/10 animate-pulse"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="floating-animation">
            <Heart className="w-16 h-16 text-green-500 mx-auto mb-6 animate-bounce" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 animate-fade-in">
            Petshop <span className="text-green-600">Melhor Amigo</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-slide-up">
            Onde seu animal de estimação é mais do que um bichinho, é um membro especial da sua família
          </p>
          <Button 
            onClick={() => setCurrentPage('products')}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Conheça Nossos Serviços
          </Button>
        </div>
        <div className="wave-decoration absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-white">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Nossos Serviços</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="service-card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="text-center">
                <Scissors className="w-12 h-12 text-green-600 mx-auto mb-4 group-hover:animate-spin" />
                <CardTitle className="text-green-700">Tosa Especializada</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Proporcionamos serviços profissionais de tosa para cães de todas as raças com técnicas avançadas.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="service-card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="text-center">
                <Bath className="w-12 h-12 text-green-600 mx-auto mb-4 group-hover:animate-bounce" />
                <CardTitle className="text-green-700">Banho Relaxante</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Banhos relaxantes com produtos de qualidade, seguros e adequados para cada tipo de pelagem.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="service-card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="text-center">
                <ShoppingBag className="w-12 h-12 text-green-600 mx-auto mb-4 group-hover:animate-pulse" />
                <CardTitle className="text-green-700">Produtos Premium</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Rações premium, brinquedos interativos e produtos de higiene cuidadosamente selecionados.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Sobre Nós</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                No Petshop "Melhor Amigo", nós entendemos que seu animal de estimação é mais do que apenas um bichinho, 
                é um membro especial da sua família. Com isso em mente, estamos comprometidos em fornecer cuidados 
                excepcionais e serviços de alta qualidade.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Com uma equipe dedicada e apaixonada por animais, nossos profissionais treinados estão prontos para 
                oferecer os melhores cuidados para o seu pet.
              </p>
              <div className="flex items-center space-x-4">
                <Star className="w-6 h-6 text-yellow-500 fill-current" />
                <span className="text-gray-700 font-semibold">13 profissionais especializados</span>
              </div>
            </div>
            <div className="relative">
              <img 
                src={happyPetsImg} 
                alt="Pets felizes" 
                className="rounded-lg shadow-lg w-full h-80 object-cover transform hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-600/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )

  const renderProducts = () => (
    <div className="min-h-screen py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Nossos Produtos e Serviços</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="product-card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-green-700">{product.name}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-green-600">{product.price}</span>
                  <Button 
                    onClick={() => setCurrentPage('contact')}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    Solicitar Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )

  const renderGallery = () => (
    <div className="min-h-screen py-16 px-4 bg-white">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Galeria de Fotos</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Veja alguns dos adoráveis clientes que já passaram pelo nosso petshop. É um verdadeiro prazer 
          atender a cada um deles e contribuir para o seu bem-estar e felicidade.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery-item group relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white p-4 font-medium">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderContact = () => (
    <div className="min-h-screen py-16 px-4 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Entre em Contato</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="contact-form">
            <CardHeader>
              <CardTitle className="text-green-700">Envie sua Mensagem</CardTitle>
              <CardDescription>
                Preencha o formulário abaixo e entraremos em contato em breve.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                    rows={4}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    id="newsletter"
                    name="newsletter"
                    type="checkbox"
                    checked={formData.newsletter}
                    onChange={handleInputChange}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="newsletter" className="text-sm">
                    Quero receber atualizações e promoções por e-mail
                  </Label>
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-700">Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Endereço</p>
                    <p className="text-gray-600">Rua dos Pets, 123 - Centro</p>
                    <p className="text-gray-600">São Paulo, SP - CEP: 01234-567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Telefone</p>
                    <p className="text-gray-600">(81) 1234-5678</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">E-mail</p>
                    <p className="text-gray-600">contato@melhoramigo.com.br</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-green-700">Horário de Funcionamento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Segunda a Sexta</span>
                    <span className="text-gray-600">8h às 18h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sábado</span>
                    <span className="text-gray-600">8h às 16h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingo</span>
                    <span className="text-gray-600">Fechado</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Heart className="w-8 h-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-800">Melhor Amigo</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => setCurrentPage('home')}
                className={`nav-link ${currentPage === 'home' ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors duration-200`}
              >
                Início
              </button>
              <button 
                onClick={() => setCurrentPage('products')}
                className={`nav-link ${currentPage === 'products' ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors duration-200`}
              >
                Produtos
              </button>
              <button 
                onClick={() => setCurrentPage('gallery')}
                className={`nav-link ${currentPage === 'gallery' ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors duration-200`}
              >
                Galeria
              </button>
              <button 
                onClick={() => setCurrentPage('contact')}
                className={`nav-link ${currentPage === 'contact' ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors duration-200`}
              >
                Contato
              </button>
            </div>
            <div className="md:hidden">
              <Button 
                onClick={() => setCurrentPage(currentPage === 'home' ? 'products' : 'home')}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Menu
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'home' && renderHome()}
      {currentPage === 'products' && renderProducts()}
      {currentPage === 'gallery' && renderGallery()}
      {currentPage === 'contact' && renderContact()}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-6 h-6 text-green-500" />
                <span className="text-xl font-bold">Melhor Amigo</span>
              </div>
              <p className="text-gray-400">
                Cuidando do seu melhor amigo com amor, carinho e profissionalismo.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Serviços</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button
                    onClick={() => setCurrentPage('products')}
                    className="hover:text-green-400 transition-colors duration-200 text-left"
                  >
                    Tosa Especializada
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setCurrentPage('products')}
                    className="hover:text-green-400 transition-colors duration-200 text-left"
                  >
                    Banho Relaxante
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setCurrentPage('products')}
                    className="hover:text-green-400 transition-colors duration-200 text-left"
                  >
                    Produtos Premium
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setCurrentPage('products')}
                    className="hover:text-green-400 transition-colors duration-200 text-left"
                  >
                    Brinquedos Interativos
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contato</h3>
              <div className="space-y-2 text-gray-400">
                <p>Rua dos Pets, 123 - Ipsep</p>
                <p>(81) 9644-5763</p>
                <p>contato@melhoramigo.com.br</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Petshop Melhor Amigo. Todos os direitos reservados a G2FullStack.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

