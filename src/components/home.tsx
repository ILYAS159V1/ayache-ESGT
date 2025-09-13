import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Users, 
  Award, 
  Clock, 
  Euro, 
  BookOpen,
  Phone,
  Mail,
  MapIcon,
  Star,
  CheckCircle
} from 'lucide-react';

export default function Home() {
  const courses = [
    {
      id: '1',
      title: 'Géomètre-Topographe',
      description: 'Formation complète en topographie et géométrie appliquée',
      duration: '24 mois',
      price: '8500€',
      level: 'Professionnel',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80'
    },
    {
      id: '2',
      title: 'Cartographie Numérique',
      description: 'Maîtrise des outils de cartographie moderne et SIG',
      duration: '12 mois',
      price: '4200€',
      level: 'Spécialisation',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80'
    },
    {
      id: '3',
      title: 'Drone et Photogrammétrie',
      description: 'Techniques avancées de relevé par drone',
      duration: '6 mois',
      price: '2800€',
      level: 'Technique',
      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80'
    }
  ];

  const testimonials = [
    {
      name: 'Pierre Dubois',
      role: 'Géomètre certifié',
      content: 'Une formation exceptionnelle qui m\'a permis de maîtriser tous les aspects de la topographie moderne.',
      rating: 5
    },
    {
      name: 'Marie Leroy',
      role: 'Cartographe SIG',
      content: 'Les professeurs sont des experts reconnus. J\'ai trouvé un emploi immédiatement après ma formation.',
      rating: 5
    },
    {
      name: 'Jean Martin',
      role: 'Technicien drone',
      content: 'Matériel de pointe et formation pratique excellente. Je recommande vivement cette école.',
      rating: 5
    }
  ];

  const advantages = [
    'Matériel professionnel dernière génération',
    'Professeurs experts du secteur',
    'Stages en entreprise garantis',
    'Taux d\'insertion professionnelle 95%',
    'Certification reconnue par l\'État',
    'Suivi personnalisé des étudiants'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">École de Topographie</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#formations" className="text-gray-600 hover:text-blue-600">Formations</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600">À propos</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600">Contact</a>
              <Link to="/login">
                <Button>Connexion</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Formez-vous aux métiers de la 
                <span className="text-blue-200"> Topographie</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                École de référence depuis 1985, nous formons les professionnels de demain 
                avec des équipements de pointe et une pédagogie innovante.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  Découvrir nos formations
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  S'inscrire maintenant
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80" 
                alt="Topographie moderne"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">38+</div>
              <div className="text-gray-600">Années d'expérience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">2500+</div>
              <div className="text-gray-600">Diplômés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600">Taux d'insertion</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">15</div>
              <div className="text-gray-600">Formateurs experts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="formations" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos Formations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des programmes complets adaptés aux besoins du marché, 
              alliant théorie et pratique professionnelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{course.level}</Badge>
                    <span className="text-2xl font-bold text-blue-600">{course.price}</span>
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-1" />
                      <span className="text-sm">{course.duration}</span>
                    </div>
                  </div>
                  <Button className="w-full">En savoir plus</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Pourquoi choisir notre école ?
              </h2>
              <div className="space-y-4">
                {advantages.map((advantage, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{advantage}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" 
                alt="Équipement professionnel"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Témoignages
            </h2>
            <p className="text-xl text-gray-600">
              Ce que disent nos anciens étudiants
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Contactez-nous
              </h2>
              <p className="text-gray-300 mb-8">
                Prêt à commencer votre formation ? Notre équipe est là pour vous accompagner 
                dans votre projet professionnel.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-400" />
                  <span>+33 1 23 45 67 89</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span>contact@ecole-topographie.fr</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapIcon className="h-5 w-5 text-blue-400" />
                  <span>123 Avenue de la Topographie, 75001 Paris</span>
                </div>
              </div>
            </div>

            <div>
              <Card className="bg-white text-gray-900">
                <CardHeader>
                  <CardTitle>Demande d'information</CardTitle>
                  <CardDescription>
                    Remplissez ce formulaire pour recevoir notre documentation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Prénom</label>
                      <input 
                        type="text" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Nom</label>
                      <input 
                        type="text" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Formation d'intérêt</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Choisir une formation</option>
                      <option>Géomètre-Topographe</option>
                      <option>Cartographie Numérique</option>
                      <option>Drone et Photogrammétrie</option>
                    </select>
                  </div>
                  <Button className="w-full">
                    Envoyer la demande
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="h-6 w-6 text-blue-400" />
                <span className="text-lg font-bold">École de Topographie</span>
              </div>
              <p className="text-gray-300">
                Formation d'excellence aux métiers de la topographie depuis 1985.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Formations</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Géomètre-Topographe</li>
                <li>Cartographie Numérique</li>
                <li>Drone et Photogrammétrie</li>
                <li>Formation continue</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">École</h3>
              <ul className="space-y-2 text-gray-300">
                <li>À propos</li>
                <li>Équipe pédagogique</li>
                <li>Équipements</li>
                <li>Partenaires</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-300">
                <li>+33 1 23 45 67 89</li>
                <li>contact@ecole-topographie.fr</li>
                <li>123 Avenue de la Topographie</li>
                <li>75001 Paris</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 École de Topographie. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}