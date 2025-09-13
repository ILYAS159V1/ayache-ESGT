import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  Calendar,
  TrendingUp,
  FileText,
  Settings,
  LogOut
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  const stats = [
    { title: 'Étudiants actifs', value: '156', icon: Users, color: 'text-blue-600' },
    { title: 'Formations', value: '8', icon: BookOpen, color: 'text-green-600' },
    { title: 'Professeurs', value: '12', icon: GraduationCap, color: 'text-purple-600' },
    { title: 'Sessions ce mois', value: '24', icon: Calendar, color: 'text-orange-600' },
  ];

  const recentActivities = [
    { action: 'Nouvelle inscription', details: 'Marie Dubois - Formation Géomètre', time: 'Il y a 2h' },
    { action: 'Note ajoutée', details: 'Topographie avancée - Jean Martin', time: 'Il y a 4h' },
    { action: 'Absence déclarée', details: 'Prof. Durand - 15 Mars', time: 'Il y a 6h' },
    { action: 'Nouveau document', details: 'Support de cours - Cartographie', time: 'Il y a 1j' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tableau de bord Administrateur</h1>
              <p className="text-gray-600">Bienvenue, {user?.firstName} {user?.lastName}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary">Administrateur</Badge>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Paramètres
              </Button>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
              <CardDescription>Accès direct aux fonctionnalités principales</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Users className="h-4 w-4 mr-2" />
                Gérer les utilisateurs
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <BookOpen className="h-4 w-4 mr-2" />
                Gérer les formations
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Planning général
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Rapports et statistiques
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                Bulletins semestriels
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Activités récentes</CardTitle>
              <CardDescription>Dernières actions sur la plateforme</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.details}</p>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Actions en attente</CardTitle>
            <CardDescription>Éléments nécessitant votre attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900">Inscriptions en attente</h4>
                <p className="text-2xl font-bold text-blue-600">3</p>
                <p className="text-sm text-gray-600">À valider</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900">Absences professeurs</h4>
                <p className="text-2xl font-bold text-orange-600">1</p>
                <p className="text-sm text-gray-600">À traiter</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900">Bulletins à générer</h4>
                <p className="text-2xl font-bold text-green-600">12</p>
                <p className="text-sm text-gray-600">Prêts</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}