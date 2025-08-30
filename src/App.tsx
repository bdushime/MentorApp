import React, { useState } from 'react';
import { Search, Menu, User, Bell, Users, Play, Star, ArrowRight, Briefcase, GraduationCap, Globe, Heart, MapPin, Video, MessageCircle, X } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const mentorshipAreas = [
    { name: 'Technology & IT', icon: Briefcase, color: 'from-blue-500 to-cyan-500', mentors: '180+', youth: '850+' },
    { name: 'Business & Finance', icon: GraduationCap, color: 'from-green-500 to-emerald-500', mentors: '120+', youth: '640+' },
    { name: 'Healthcare', icon: Heart, color: 'from-red-500 to-pink-500', mentors: '95+', youth: '420+' },
    { name: 'Engineering', icon: Globe, color: 'from-purple-500 to-indigo-500', mentors: '140+', youth: '730+' },
    { name: 'Creative Arts', icon: Star, color: 'from-orange-500 to-yellow-500', mentors: '75+', youth: '380+' },
    { name: 'Education', icon: Users, color: 'from-teal-500 to-blue-500', mentors: '110+', youth: '560+' },
  ];

  const successStories = [
    { 
      name: 'Aline Uwimana', 
      field: 'Software Development', 
      mentor: 'Jean-Claude (Canada)',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      achievement: 'Landed job at tech startup',
      location: 'Kigali'
    },
    { 
      name: 'Patrick Niyonzima', 
      field: 'Digital Marketing', 
      mentor: 'Marie Mukamana (USA)',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
      achievement: 'Started own agency',
      location: 'Butare'
    },
    { 
      name: 'Grace Ingabire', 
      field: 'Financial Analysis', 
      mentor: 'David Rugema (UK)',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
      achievement: 'Promoted to team lead',
      location: 'Kigali'
    },
    { 
      name: 'Emmanuel Habimana', 
      field: 'Data Science', 
      mentor: 'Sarah Mutesi (Germany)',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      achievement: 'Accepted to master\'s program',
      location: 'Musanze'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-x-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M40 40c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm20-20c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Header */}
      <header className="relative z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  RwandaBridge
                </span>
                <span className="text-xs text-emerald-300 font-medium">Diaspora • Youth • Future</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Find mentors, skills, opportunities in Rwanda..."
                  className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-gray-300 focus:outline-none focus:border-emerald-400 focus:bg-white/15 transition-all duration-300"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              <button className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                <Users className="w-4 h-4" />
                <span className="font-semibold">Join Network</span>
              </button>
              <button className="p-3 hover:bg-white/10 rounded-xl transition-colors">
                <Bell className="w-6 h-6" />
              </button>
              <button className="p-3 hover:bg-white/10 rounded-xl transition-colors">
                <User className="w-6 h-6" />
              </button>
              <button 
                className="md:hidden p-3 hover:bg-white/10 rounded-xl transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-white/10">
              <div className="flex flex-col space-y-3 mt-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Find mentors, opportunities..."
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:border-emerald-400 transition-colors"
                  />
                </div>
                <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 px-6 py-3 rounded-xl transition-all duration-300">
                  <Users className="w-4 h-4" />
                  <span className="font-semibold">Join Network</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 rounded-full px-8 py-3 text-emerald-300 text-sm font-medium mb-8">
              <MapPin className="w-4 h-4 mr-2" />
              Connecting Rwanda's Future Leaders
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            Bridge Rwanda's{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
              Next Generation
            </span>
            <br />
            of Talent
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Connect talented Rwandan youth with experienced diaspora professionals. 
            Build careers, share knowledge, and create lasting impact through meaningful mentorship.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-3 shadow-2xl">
              <Play className="w-6 h-6" />
              <span>Explore Mentors</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="px-10 py-5 border-2 border-white/30 hover:border-emerald-400 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-emerald-500/10 backdrop-blur-sm">
              Become a Mentor
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="text-3xl font-bold text-emerald-400 mb-2">720+</div>
              <div className="text-gray-300">Diaspora Mentors</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="text-3xl font-bold text-blue-400 mb-2">3,580+</div>
              <div className="text-gray-300">Youth Connected</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="text-3xl font-bold text-teal-400 mb-2">89%</div>
              <div className="text-gray-300">Job Placement Rate</div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-32 left-16 w-24 h-24 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-40 h-40 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full animate-pulse delay-500"></div>
      </section>

      {/* Mentorship Areas */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              Professional{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Mentorship Areas
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Connect with diaspora professionals across key industries driving Rwanda's economic growth and development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentorshipAreas.map((area, index) => (
              <div
                key={area.name}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/20 cursor-pointer overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${area.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className={`w-20 h-20 bg-gradient-to-br ${area.color} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <area.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                    {area.name}
                  </h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Mentors Available</span>
                      <span className="text-emerald-400 font-semibold">{area.mentors}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Youth Seeking Guidance</span>
                      <span className="text-blue-400 font-semibold">{area.youth}</span>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-400 group-hover:text-emerald-300 transition-colors">
                    <span className="text-sm font-medium">Explore mentors</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 px-6 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              Success{' '}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Stories
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Real impact stories from Rwandan youth who transformed their careers through diaspora mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {successStories.map((story, index) => (
              <div
                key={story.name}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20 cursor-pointer"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center space-x-2 text-white">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm font-medium">{story.location}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-300 transition-colors">
                    {story.name}
                  </h3>
                  <p className="text-gray-400 mb-2 text-sm">{story.field}</p>
                  <p className="text-blue-300 mb-3 text-sm font-medium">Mentored by {story.mentor}</p>
                  <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-xl p-3 mb-4">
                    <p className="text-emerald-300 text-sm font-medium">{story.achievement}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">Success Story</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-300 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              How{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                It Works
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Simple steps to connect, learn, and grow with Rwanda's global professional network.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <User className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Create Profile</h3>
              <p className="text-gray-300 leading-relaxed">
                Share your skills, goals, and aspirations. Let mentors discover your potential and passion.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <Video className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Get Matched</h3>
              <p className="text-gray-300 leading-relaxed">
                Our AI connects you with diaspora professionals who align with your career interests and goals.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <MessageCircle className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Grow Together</h3>
              <p className="text-gray-300 leading-relaxed">
                Engage in regular mentorship sessions, skill-building workshops, and career development programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-emerald-900/30 to-blue-900/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Creating{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Lasting Impact
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Together, we're building Rwanda's future by connecting global expertise with local talent, 
            creating opportunities that transform lives and communities.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300">
              <div className="text-4xl font-bold text-emerald-400 mb-3">2,500+</div>
              <div className="text-lg text-gray-300 mb-2">Successful Mentorships</div>
              <div className="text-sm text-gray-400">Across 15+ countries</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300">
              <div className="text-4xl font-bold text-blue-400 mb-3">$2.8M+</div>
              <div className="text-lg text-gray-300 mb-2">Career Value Created</div>
              <div className="text-sm text-gray-400">Average salary increase: 340%</div>
            </div>
          </div>

          <div className="mt-12">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Join the Movement
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-2xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">RwandaBridge</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Empowering Rwanda's youth through meaningful connections with diaspora professionals worldwide.
              </p>
              <div className="text-sm text-emerald-300">
                🇷🇼 Proudly supporting Rwanda's Vision 2050
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">For Youth</h4>
              <div className="space-y-3 text-gray-400">
                <a href="#" className="block hover:text-emerald-300 transition-colors">Find Mentors</a>
                <a href="#" className="block hover:text-emerald-300 transition-colors">Skill Development</a>
                <a href="#" className="block hover:text-emerald-300 transition-colors">Job Opportunities</a>
                <a href="#" className="block hover:text-emerald-300 transition-colors">Success Stories</a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">For Diaspora</h4>
              <div className="space-y-3 text-gray-400">
                <a href="#" className="block hover:text-emerald-300 transition-colors">Become Mentor</a>
                <a href="#" className="block hover:text-emerald-300 transition-colors">Impact Dashboard</a>
                <a href="#" className="block hover:text-emerald-300 transition-colors">Community</a>
                <a href="#" className="block hover:text-emerald-300 transition-colors">Resources</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 RwandaBridge. Building bridges between diaspora expertise and local talent.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;