'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Scissors, 
  Users, 
  Package, 
  ShoppingCart, 
  Star,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Users,
      title: 'Multi-Role Management',
      description: 'Seamlessly manage clients, tailors, and administrators with role-based access control.'
    },
    {
      icon: Package,
      title: 'Material Tracking',
      description: 'Keep track of client materials and inventory with detailed descriptions and images.'
    },
    {
      icon: ShoppingCart,
      title: 'Order Management',
      description: 'Handle both custom sewing orders and design purchases with real-time status updates.'
    },
    {
      icon: Scissors,
      title: 'Design Catalog',
      description: 'Browse and purchase from a beautiful catalog of pre-made designs and patterns.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Boutique Owner',
      content: 'BestWayKlodin has revolutionized how I manage my tailoring business. The order tracking is phenomenal!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Custom Tailor',
      content: 'The material management system keeps everything organized. I can focus on what I do best - creating.',
      rating: 5
    },
    {
      name: 'Emma Davis',
      role: 'Fashion Designer',
      content: 'Perfect for managing client orders and tracking project progress. Highly recommended!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Scissors className="h-8 w-8 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">BestWayKlodin</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="hover:bg-purple-100">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center mb-8">
              <div className="bg-white p-4 rounded-full shadow-lg">
                <Scissors className="h-16 w-16 text-purple-600" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Professional{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Tailoring
              </span>{' '}
              Management
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Streamline your tailoring business with our comprehensive management system. 
              Handle orders, track materials, manage clients, and grow your business efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50"
                >
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Powerful features designed specifically for tailoring businesses of all sizes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="mx-auto bg-gradient-to-br from-purple-100 to-blue-100 p-3 rounded-full w-fit mb-4">
                    <feature.icon className="h-8 w-8 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg font-semibold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose BestWayKlodin?
              </h2>
              <div className="space-y-4">
                {[
                  'Real-time order tracking and status updates',
                  'Secure client material management',
                  'Automated workflow optimization',
                  'Comprehensive reporting and analytics',
                  'Mobile-responsive design',
                  '24/7 customer support'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="mb-6 text-purple-100">
                Join thousands of tailors who have streamlined their operations with BestWayKlodin.
              </p>
              <Link href="/register">
                <Button 
                  size="lg" 
                  className="w-full bg-white text-purple-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-200"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Loved by Professionals
            </h2>
            <p className="text-lg text-gray-600">
              See what our customers say about BestWayKlodin
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <CardDescription className="text-gray-700 italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Transform your tailoring business today with our comprehensive management system.
          </p>
          <Link href="/register">
            <Button 
              size="lg" 
              className="bg-white text-purple-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-200"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Scissors className="h-8 w-8 text-purple-400" />
              <span className="text-xl font-bold">BestWayKlodin</span>
            </div>
            <p className="text-gray-400 mb-4">
              Professional tailoring management made simple.
            </p>
            <p className="text-sm text-gray-500">
              © 2024 BestWayKlodin. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}