import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Activity, Users, CalendarDays, ArrowRight, CheckCircle2, MapPin, Phone, Mail, Menu, X } from 'lucide-react';

const scheduleData: Record<string, any[]> = {
  Monday: [
    { time: '06:00 AM', name: 'Power Lifting', instructor: 'Coach Marcus', duration: '60 Min', status: 'FULL' },
    { time: '08:00 AM', name: 'HIIT Circuit', instructor: 'Coach Sarah', duration: '45 Min', status: 'OPEN' },
    { time: '12:00 PM', name: 'Core Crusher', instructor: 'Coach Liam', duration: '30 Min', status: 'WAITLIST' },
    { time: '05:00 PM', name: 'Advanced Mobility', instructor: 'Coach Elena', duration: '60 Min', status: 'OPEN' },
    { time: '07:00 PM', name: 'Muay Thai Fundamentals', instructor: 'Coach Raj', duration: '90 Min', status: 'OPEN' }
  ],
  Tuesday: [
    { time: '06:00 AM', name: 'CrossFit WOD', instructor: 'Coach Alex', duration: '60 Min', status: 'OPEN' },
    { time: '09:00 AM', name: 'Yoga Flow', instructor: 'Coach Mia', duration: '60 Min', status: 'OPEN' },
    { time: '05:00 PM', name: 'HIIT Circuit', instructor: 'Coach Sarah', duration: '45 Min', status: 'FULL' },
  ],
  Wednesday: [
    { time: '07:00 AM', name: 'Boxing Basics', instructor: 'Coach Raj', duration: '60 Min', status: 'OPEN' },
    { time: '12:00 PM', name: 'Strength & Conditioning', instructor: 'Coach Marcus', duration: '60 Min', status: 'WAITLIST' },
    { time: '06:00 PM', name: 'Advanced Yoga', instructor: 'Coach Mia', duration: '90 Min', status: 'OPEN' },
  ],
  Thursday: [
    { time: '06:00 AM', name: 'Power Lifting', instructor: 'Coach Marcus', duration: '60 Min', status: 'OPEN' },
    { time: '05:00 PM', name: 'Core Crusher', instructor: 'Coach Liam', duration: '30 Min', status: 'OPEN' },
  ],
  Friday: [
    { time: '08:00 AM', name: 'HIIT Circuit', instructor: 'Coach Sarah', duration: '45 Min', status: 'FULL' },
    { time: '12:00 PM', name: 'Mobility & Recovery', instructor: 'Coach Elena', duration: '60 Min', status: 'OPEN' },
    { time: '06:00 PM', name: 'Open Gym Challenge', instructor: 'Coach Alex', duration: '120 Min', status: 'OPEN' },
  ],
  Saturday: [
    { time: '09:00 AM', name: 'Weekend Warrior', instructor: 'Coach Alex', duration: '90 Min', status: 'OPEN' },
    { time: '11:00 AM', name: 'Yoga Flow', instructor: 'Coach Mia', duration: '60 Min', status: 'OPEN' },
  ],
  Sunday: [
    { time: '10:00 AM', name: 'Active Recovery', instructor: 'Coach Elena', duration: '60 Min', status: 'OPEN' },
  ]
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [isMembershipModalOpen, setIsMembershipModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const openMembershipModal = (plan: string) => {
    setSelectedPlan(plan);
    setIsMembershipModalOpen(true);
    setSubmitStatus('idle');
  };

  const openReservationModal = (cls: any) => {
    if (cls.status === 'FULL') return;
    setSelectedClass(cls);
    setIsReservationModalOpen(true);
    setSubmitStatus('idle');
  };

  const closeModal = () => {
    setIsMembershipModalOpen(false);
    setIsReservationModalOpen(false);
    setTimeout(() => setSubmitStatus('idle'), 300);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setTimeout(() => {
      setSubmitStatus('success');
      setTimeout(() => {
        closeModal();
      }, 2000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-amber-400 selection:text-black">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-neutral-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2">
              <Dumbbell className="h-8 w-8 text-amber-400" />
              <span className="font-display tracking-widest text-3xl mt-1 uppercase text-white">Powerhouse</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#classes" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors uppercase tracking-widest">Classes</a>
              <a href="#schedule" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors uppercase tracking-widest">Schedule</a>
              <a href="#pricing" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors uppercase tracking-widest">Pricing</a>
              <button onClick={() => openMembershipModal('Pro')} className="px-6 py-2 border border-amber-400 text-amber-400 text-xs font-bold uppercase tracking-widest hover:bg-amber-400 hover:text-black transition-all">Join Now</button>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-neutral-400 hover:text-white">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-neutral-900 border-b border-white/5"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#classes" onClick={toggleMenu} className="block px-3 py-3 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-sm uppercase tracking-widest">Classes</a>
              <a href="#schedule" onClick={toggleMenu} className="block px-3 py-3 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-sm uppercase tracking-widest">Schedule</a>
              <a href="#pricing" onClick={toggleMenu} className="block px-3 py-3 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-sm uppercase tracking-widest">Pricing</a>
              <button onClick={() => { toggleMenu(); openMembershipModal('Pro'); }} className="w-full text-left block px-3 py-3 text-sm font-medium text-amber-400 hover:bg-white/5 rounded-sm uppercase tracking-widest">Join Now</button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-400 rounded-full mix-blend-screen filter blur-[128px]"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600 rounded-full mix-blend-screen filter blur-[128px]"></div>
          <div className="absolute inset-0 z-0 bg-[radial-gradient(#525252_1px,transparent_1px)] [background-size:24px_24px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left flex flex-col md:flex-row items-center">
          <div className="md:w-3/5 md:pr-12">
            <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.3em] mb-6 text-amber-400 font-semibold">
              Established 2024 • Elite Training
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-7xl md:text-8xl lg:text-9xl leading-[0.85] font-black uppercase italic tracking-tighter"
            >
              Push Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Limits.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8 text-lg text-neutral-400 max-w-xl mx-auto md:mx-0 leading-relaxed"
            >
              Stop waiting for next year. The ultimate fitness experience designed to forge strength, endurance, and character.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row gap-6 justify-center md:justify-start items-center"
            >
              <button onClick={() => openMembershipModal('Free Trial')} className="bg-amber-400 text-black px-10 py-5 font-black uppercase text-sm italic tracking-tighter skew-x-[-12deg] shadow-[0_0_30px_rgba(251,223,7,0.2)] hover:bg-amber-500 transition-colors inline-block text-center w-full sm:w-auto">
                <span className="skew-x-[12deg] inline-block">Start Free Trial</span>
              </button>
              <div className="flex flex-col text-left">
                <span className="text-2xl font-bold italic">1.2k+</span>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Active Members</span>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:w-2/5 mt-16 md:mt-0 relative"
          >
            <div className="aspect-[3/4] rounded-lg overflow-hidden border border-white/5 relative bg-neutral-900/50 before:absolute before:inset-0 before:bg-gradient-to-t before:from-neutral-950 before:to-transparent before:z-10 flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" alt="Gym athlete" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-80 hover:opacity-100 transition-opacity duration-700 z-0" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services/Features Section */}
      <section id="classes" className="py-24 bg-neutral-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tighter italic font-black mb-4">What We Offer</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg leading-relaxed">Train your way with state-of-the-art equipment, dynamic group classes, and elite personal training.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Activity className="w-10 h-10 text-amber-400" />,
                title: "Functional Training",
                desc: "High-intensity circuits to build real-world strength and explosive power."
              },
              {
                icon: <Dumbbell className="w-10 h-10 text-amber-400" />,
                title: "Free Weights Area",
                desc: "Extensive selection of barbells, dumbbells, and racks for heavy lifting."
              },
              {
                icon: <Users className="w-10 h-10 text-amber-400" />,
                title: "Group Classes",
                desc: "From HIIT to Yoga. Find your community and sweat together."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-neutral-900/50 border border-white/5 p-8 hover:border-amber-400 transition-colors group"
              >
                <div className="bg-white/5 w-16 h-16 rounded flex items-center justify-center border-l-2 border-amber-400 group-hover:bg-amber-400/10 mb-6 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-display font-bold italic uppercase tracking-wider mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-24 bg-neutral-900/30 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 relative"
            >
               <div className="aspect-square rounded-lg overflow-hidden border border-white/5 relative bg-neutral-900/50 before:absolute before:inset-0 before:bg-gradient-to-t before:from-neutral-950 before:to-transparent before:z-10">
                  <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop" alt="Gym community" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-70 hover:opacity-100 transition-opacity duration-700" />
               </div>
               {/* Floating badge */}
               <div className="absolute -bottom-8 -right-8 bg-amber-400 text-black p-8 hidden md:block z-20">
                  <p className="text-5xl font-display font-black italic tracking-tighter">10+</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold">Years of Excellence</p>
               </div>
            </motion.div>
            
            <div className="w-full lg:w-1/2">
              <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tighter italic font-black mb-8">Why Choose <span className="text-amber-400">Powerhouse</span></h2>
              
              <div className="space-y-8">
                {[
                  { title: "Expert Trainers", desc: "Our certified coaches push you beyond your limits safely. Experience elite programming tailored to your specific goals." },
                  { title: "Specialized Equipment", desc: "No queues for racks. We boast a massive free-weight section, competition-grade lifting platforms, and cutting-edge cardio machinery." },
                  { title: "Unrivaled Community", desc: "Surround yourself with people who demand more from themselves. The energy in our facility is infectious and drives results." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="mt-1">
                      <CheckCircle2 className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold italic uppercase tracking-wider mb-2">{item.title}</h3>
                      <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Class Schedule Section */}
      <section id="schedule" className="py-24 bg-neutral-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tighter italic font-black mb-4">Class Schedule</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg leading-relaxed">Join our high-intensity sessions led by elite instructors. Reserve your spot today.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Day Selector */}
            <div className="flex overflow-x-auto gap-4 mb-8 pb-4">
              {Object.keys(scheduleData).map((day) => (
                <button 
                  key={day} 
                  onClick={() => setSelectedDay(day)}
                  className={`px-6 py-3 border whitespace-nowrap text-xs font-bold uppercase tracking-widest transition-colors ${selectedDay === day ? 'bg-amber-400 text-black border-amber-400' : 'bg-transparent border-white/10 text-neutral-400 hover:text-white hover:border-white/30'}`}>
                  {day}
                </button>
              ))}
            </div>

            {/* Class List */}
            <div className="space-y-4 min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDay}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {scheduleData[selectedDay].map((cls, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-neutral-900/50 border border-white/5 border-l-2 border-l-amber-400 hover:bg-white/5 transition-colors group"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 mb-4 md:mb-0">
                    <div className="w-24">
                      <p className="text-xl font-display font-black tracking-tighter italic text-amber-400">{cls.time}</p>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">{cls.duration}</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold italic uppercase">{cls.name}</p>
                      <p className="text-xs text-neutral-400 uppercase tracking-widest mt-1">Instructor: <span className="text-white">{cls.instructor}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-[10px] px-3 py-1 font-bold tracking-widest uppercase rounded ${
                      cls.status === 'FULL' ? 'bg-red-500/10 text-red-500' : 
                      cls.status === 'WAITLIST' ? 'bg-amber-400/10 text-amber-400' : 
                      'bg-white/10 text-white'
                    }`}>
                      {cls.status}
                    </span>
                    <button 
                      onClick={() => openReservationModal(cls)}
                      disabled={cls.status === 'FULL'}
                      className={`px-6 py-2 border border-white/10 text-xs font-bold uppercase tracking-widest transition-colors opacity-0 group-hover:opacity-100 hidden md:block ${cls.status === 'FULL' ? 'opacity-50 cursor-not-allowed' : 'hover:border-amber-400 hover:text-amber-400'}`}>
                      Reserve
                    </button>
                  </div>
                </motion.div>
              ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-neutral-900/30 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tighter italic font-black mb-4">Membership Plans</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg">No hidden fees. No long-term contracts. Just pure fitness.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Tier */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-900/50 border border-white/5 p-8 flex flex-col rounded-lg"
            >
              <h3 className="font-display text-2xl font-bold italic uppercase tracking-wider text-neutral-400 mb-2">Basic</h3>
              <div className="mb-6">
                <span className="text-5xl font-display font-black tracking-tighter italic">NPR 2,999</span>
                <span className="text-neutral-500 text-[10px] uppercase tracking-widest ml-2">/ month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['Access to cardio zone', 'Locker rooms & showers', 'Open 24/7', '1 Guest pass per month'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 bg-white/5 opacity-60">
                    <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white text-sm font-bold italic">{item}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => openMembershipModal('Basic')} className="w-full py-4 border border-white/10 hover:bg-white/10 font-bold uppercase tracking-widest text-xs transition-colors">
                Select Basic
              </button>
            </motion.div>

            {/* Pro Tier (Popular) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-neutral-900/50 border border-amber-400/30 border-l-2 border-l-amber-400 p-8 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(251,223,7,0.05)] rounded-lg"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 px-4 py-1 text-[10px] text-black font-bold uppercase tracking-[0.2em]">
                Most Popular
              </div>
              <h3 className="font-display text-2xl font-bold italic uppercase tracking-wider text-amber-400 mb-2">Pro</h3>
              <div className="mb-6">
                <span className="text-5xl font-display font-black tracking-tighter italic text-amber-400">NPR 5,999</span>
                <span className="text-neutral-500 text-[10px] uppercase tracking-widest ml-2">/ month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['Full gym access', 'All group classes', 'Locker rooms & towels', 'Open 24/7', '4 Guest passes per month', 'Nutrition Assessment'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 bg-white/5 border-l-2 border-amber-400">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <span className="text-white text-sm font-bold italic">{item}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => openMembershipModal('Pro')} className="w-full py-4 bg-amber-400 text-black hover:bg-amber-500 font-black uppercase tracking-widest text-xs skew-x-[-12deg] transition-colors">
                <span className="skew-x-[12deg] inline-block">Select Pro</span>
              </button>
            </motion.div>

            {/* Elite Tier */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-neutral-900/50 border border-white/5 p-8 flex flex-col rounded-lg"
            >
              <h3 className="font-display text-2xl font-bold italic uppercase tracking-wider text-neutral-400 mb-2">Elite</h3>
              <div className="mb-6">
                <span className="text-5xl font-display font-black tracking-tighter italic">NPR 12,999</span>
                <span className="text-neutral-500 text-[10px] uppercase tracking-widest ml-2">/ month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['Everything in Pro', '4 Personal Training sessions', 'Sauna & Recovery Lounge access', 'Unlimited guest passes', 'Dedicated locker'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 bg-white/5 opacity-60">
                    <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white text-sm font-bold italic">{item}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => openMembershipModal('Elite')} className="w-full py-4 border border-white/10 hover:bg-white/10 font-bold uppercase tracking-widest text-xs transition-colors">
                Select Elite
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-neutral-950 pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Dumbbell className="h-8 w-8 text-amber-400" />
                <span className="font-display tracking-widest text-3xl mt-1 uppercase text-white">Powerhouse</span>
              </div>
              <p className="text-neutral-400 max-w-md mb-8 leading-relaxed text-sm">
                We are more than just a gym. We are a community of dedicated individuals pushing each other to achieve greatness. Join the movement.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <button onClick={() => window.open('https://instagram.com', '_blank')} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 cursor-pointer transition-colors text-xs opacity-70">
                  IG
                </button>
                <button onClick={() => window.open('https://facebook.com', '_blank')} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 cursor-pointer transition-colors text-xs opacity-70">
                  FB
                </button>
                <button onClick={() => window.open('https://x.com', '_blank')} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 cursor-pointer transition-colors text-xs opacity-70">
                  X
                </button>
              </div>
            </div>

            <div>
              <h4 className="font-display text-xl font-bold uppercase tracking-wider mb-6 text-white">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex flex-col text-neutral-400">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-1">Location</span>
                  <span className="text-xs font-medium text-white">Special, Kathmandu, Nepal</span>
                </li>
                <li className="flex flex-col text-neutral-400">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-1">Phone</span>
                  <span className="text-xs font-medium text-white">(555) 123-4567</span>
                </li>
                <li className="flex flex-col text-neutral-400">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-1">Email</span>
                  <span className="text-xs font-medium text-white">join@powerhouse.fitness</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-xl font-bold uppercase tracking-wider mb-6 text-white">Hours</h4>
              <ul className="space-y-4 text-neutral-400">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">Mon - Fri</span>
                  <span className="text-xs font-medium text-white">24 Hours</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">Saturday</span>
                  <span className="text-xs font-medium text-white">5 AM - 10 PM</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">Sunday</span>
                  <span className="text-xs font-medium text-white">5 AM - 8 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-xs font-medium text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} Powerhouse Fitness. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 uppercase tracking-widest text-[10px]">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      {/* Modals */}
      <AnimatePresence>
        {(isMembershipModalOpen || isReservationModalOpen) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={closeModal}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-neutral-900 border border-white/10 p-8 shadow-2xl"
            >
              <button onClick={closeModal} className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors cursor-pointer z-10">
                <X className="w-5 h-5 pointer-events-none" />
              </button>

              {submitStatus === 'success' ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-amber-400/10 rounded border border-amber-400/50 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-amber-400" />
                  </div>
                  <h3 className="text-2xl font-display uppercase italic tracking-wider mb-2 font-black">{isMembershipModalOpen ? 'Account Created' : 'Request Confirmed'}</h3>
                  <p className="text-neutral-400 text-sm">{isMembershipModalOpen ? 'Welcome to Powerhouse. You can now login and start your fitness journey.' : 'We\'ve received your details. Our team will contact you shortly.'}</p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-display uppercase italic tracking-wider mb-2 font-black text-amber-400">
                    {isMembershipModalOpen ? 'Create Account' : 'Reserve Spot'}
                  </h3>
                  <p className="text-neutral-400 text-[10px] uppercase tracking-[0.2em] mb-6">
                    {isMembershipModalOpen ? `Selected Plan: ${selectedPlan}` : `Class: ${selectedClass?.name}`}
                  </p>

                  <form onSubmit={handleModalSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] text-neutral-500 uppercase tracking-widest mb-1">Full Name</label>
                      <input required type="text" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition-colors text-white" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-[10px] text-neutral-500 uppercase tracking-widest mb-1">Email Address</label>
                      <input required type="email" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition-colors text-white" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-[10px] text-neutral-500 uppercase tracking-widest mb-1">Phone Number</label>
                      <input required type="tel" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition-colors text-white" placeholder="+1 (555) 000-0000" />
                    </div>
                    {isMembershipModalOpen && (
                      <div>
                        <label className="block text-[10px] text-neutral-500 uppercase tracking-widest mb-1">Create Password</label>
                        <input required type="password" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition-colors text-white" placeholder="••••••••" />
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={submitStatus === 'submitting'}
                      className="w-full mt-6 bg-amber-400 text-black py-4 font-black uppercase tracking-widest text-xs skew-x-[-12deg] hover:bg-amber-500 transition-colors disabled:opacity-50 flex justify-center items-center"
                    >
                      <span className="skew-x-[12deg] inline-block">
                        {submitStatus === 'submitting' ? 'Processing...' : isMembershipModalOpen ? 'Register Now' : 'Confirm'}
                      </span>
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
