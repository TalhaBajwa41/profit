'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Wallet, TrendingUp, Shield, Zap, ArrowRight, ChevronRight
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Discover & Collect
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Extraordinary NFTs
            </span>
          </h1>
          
          <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
            The world's leading digital marketplace for crypto collectibles and NFTs
          </p>
          
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            <button 
              onClick={() => router.push('/explore')}
              className="group px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
            >
              Explore NFTs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => router.push('/create')}
              className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg font-semibold hover:bg-white/20 transition-all"
            >
              Create NFT
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: 'Total Volume', value: '2.5M+' },
              { label: 'NFTs', value: '15K+' },
              { label: 'Users', value: '50K+' },
              { label: 'Earned', value: '$5M+' }
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3">
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Why Choose Us?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { icon: Wallet, title: 'Easy Wallet', color: 'from-purple-500 to-pink-500' },
              { icon: Shield, title: 'Secure Trading', color: 'from-blue-500 to-cyan-500' },
              { icon: Zap, title: 'Instant Trading', color: 'from-yellow-500 to-orange-500' },
              { icon: TrendingUp, title: 'Low Fees', color: 'from-green-500 to-emerald-500' }
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all">
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-3`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured NFTs */}
      <section className="relative py-12 px-4 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-white">Trending NFTs</h2>
            <button 
              onClick={() => router.push('/explore')}
              className="flex items-center gap-1 text-purple-400 hover:text-purple-300 font-semibold text-sm"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                onClick={() => router.push(`/nft/${i}`)}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden hover:border-purple-500/50 transition-all cursor-pointer"
              >
                <div className="aspect-square bg-gradient-to-br from-purple-600 to-pink-600"></div>
                <div className="p-3">
                  <h3 className="text-white font-bold text-sm mb-1">NFT #{i}</h3>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">0.{i}5 ETH</span>
                    <button className="px-2 py-1 bg-purple-600 rounded text-white hover:bg-purple-700">
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-3">
              Start Your NFT Journey Today
            </h2>
            <p className="text-white/90 mb-6">
              Join thousands of creators and collectors
            </p>
            <button 
              onClick={() => router.push('/explore')}
              className="px-6 py-3 bg-white text-purple-600 rounded-lg font-bold hover:bg-gray-100 transition-all"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .animate-pulse {
          animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}