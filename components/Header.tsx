import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter nimbus-gradient-text">
        Nimbus Answers
      </h1>
      <p className="text-lg sm:text-xl mt-2 text-nimbus-silver/80">
        Your Sovereign AI Search Engine
      </p>
    </header>
  );
};

export default Header;
