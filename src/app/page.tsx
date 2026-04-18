'use client';

import Header from '@/components/Header';
import Profile from '@/components/Profile';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Internships from '@/components/Internships';
import Contacts from '@/components/Contacts';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Profile />
      <About />
      <Skills />
      <Projects />
      <Internships />
      <Contacts />
    </div>
  );
}
