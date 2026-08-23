import React, { useState, useEffect, useRef } from 'react';
import { teamByYear, YEARS } from './data/team';
import OvalHeaderBar from './components/layout/OvalHeaderBar';
import SectionNav from './components/layout/SectionNav';
import CoverSlide from './components/team/CoverSlide';
import SingleMemberSection from './components/team/SingleMemberSection';
import MemberPairSection from './components/team/MemberPairSection';
import MemberGridSection from './components/team/MemberGridSection';

const SECTIONS = [
  { id: 'cover', title: 'Cover' },
  { id: 'chairperson', title: 'Chairperson' },
  { id: 'vice-chairpersons', title: 'Vice Chairpersons' },
  { id: 'secretary', title: 'Secretary & Joint Sec' },
  { id: 'treasurer', title: 'Treasurer & Joint Treas' },
  { id: 'student-leaders', title: 'Student Leaders' },
  { id: 'event-heads', title: 'Event Heads' },
  { id: 'publicity-heads', title: 'Publicity Heads' },
  { id: 'creatives-head', title: 'Creatives Head' },
  { id: 'technical-heads', title: 'Technical Heads' },
];

export default function App() {
  const [selectedYear, setSelectedYear] = useState(YEARS[0]);
  const [activeSection, setActiveSection] = useState('cover');
  const containerRef = useRef(null);

  // Get current year's team data with fallback to empty structure
  const currentTeam = teamByYear[selectedYear] || teamByYear[YEARS[0]];

  // Smooth scroll to target section by ID
  const handleNavigate = (id) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // IntersectionObserver to auto-update active nav dot on scroll
  useEffect(() => {
    const observerOptions = {
      root: containerRef.current,
      threshold: 0.5,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Fixed Floating Navigation Header Bar on Top of Screen */}
      <OvalHeaderBar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Fixed Right-Edge Section Dots Navigator */}
      <SectionNav 
        sections={SECTIONS} 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
      />

      {/* Main Snap Container for Full Viewport Slides */}
      <div ref={containerRef} className="snap-container relative w-full">
        {/* Slide 1: Cover Hero */}
        <CoverSlide 
          selectedYear={selectedYear} 
          onSelectYear={setSelectedYear} 
        />

        {/* Slide 2: Upper Core (Chairperson) */}
        <SingleMemberSection 
          id="chairperson"
          sectionTitle="Upper Core"
          roleTitle="Chairperson"
          member={currentTeam.chairperson}
          decoration="tape"
        />

        {/* Slide 3: Vice Chairpersons (Matches Reference Image 1) */}
        <MemberPairSection 
          id="vice-chairpersons"
          sectionTitle="Vice Chairpersons"
          members={currentTeam.viceChairpersons}
          layoutStyle="centered-title"
          decoration="pin"
          rotations={[-6, 4]}
          leafCorner="top-left-bottom-right"
        />

        {/* Slide 4: Secretary & Joint Secretary (Matches Reference Image 2) */}
        <MemberPairSection 
          id="secretary"
          sectionTitle="Secretary"
          members={[
            { ...currentTeam.secretary, role: "Secretary" },
            { ...currentTeam.jointSecretary, role: "Joint Secretary" }
          ]}
          layoutStyle="split-roles"
          decoration="clip"
          rotations={[-2, 6]}
          leafCorner="top-left-bottom-right"
        />

        {/* Slide 5: Treasurer & Joint Treasurer */}
        <MemberPairSection 
          id="treasurer"
          sectionTitle="TREASURER"
          showTopTitle={true}
          members={[
            { ...currentTeam.treasurer, role: "Treasurer" },
            { ...currentTeam.jointTreasurer, role: "Joint Treasurer" }
          ]}
          layoutStyle="split-roles"
          decoration="pin"
          rotations={[-5, -2]}
          leafCorner="top-right-bottom-left"
        />

        {/* Slide 6: Student Leaders */}
        <MemberGridSection 
          id="student-leaders"
          sectionTitle="Student Leaders"
          members={currentTeam.studentLeaders}
          leafCorner="top-left-bottom-right"
        />

        {/* Slide 7: Event Heads (3 Cards; Main Title "Heads" ONLY appears here!) */}
        <MemberGridSection 
          id="event-heads"
          sectionTitle="Heads"
          subTitle="Event Heads"
          members={currentTeam.eventHeads}
          leafCorner="top-right-bottom-left"
        />

        {/* Slide 8: Publicity Heads (3 Cards; NO "Heads" main title) */}
        <MemberGridSection 
          id="publicity-heads"
          sectionTitle=""
          subTitle="Publicity Heads"
          members={currentTeam.publicityHeads}
          leafCorner="top-left-bottom-right"
        />

        {/* Slide 9: Creatives Head (2 Cards; NO "Heads" main title - Matches Reference Image 2) */}
        <MemberGridSection 
          id="creatives-head"
          sectionTitle=""
          subTitle="Creatives Head"
          members={currentTeam.creativesHead}
          leafCorner="top-right-bottom-left"
        />

        {/* Slide 10: Technical Heads (2 Cards; NO "Heads" main title) */}
        <MemberGridSection 
          id="technical-heads"
          sectionTitle=""
          subTitle="Technical Heads"
          members={currentTeam.technicalHeads}
          leafCorner="top-left-bottom-right"
        />
      </div>
    </div>
  );
}
