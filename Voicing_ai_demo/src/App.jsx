import React from "react";

const App = () => {
  return (
    <div>
      <div>
        <nav className="flex w-screen">
          <div className="logo-voicing-ai mt-7 ml-40 font-(family-name:--font-inter) font-bold text-[26px] cursor-pointer">
            Voicing <span className="text-voicing-ai-blue">AI</span>
          </div>
          <ul className="flex gap-8 ml-10 mt-9 font-(family-name:--font-inter) font-normal text-lg">
            <li>Enterprise</li>
            <li>Resources</li>
            <li>Use Case</li>
            <li>Technology</li>
            <li>Contact Us</li>
          </ul>
          <button className="bg-voicing-ai-blue px-4 py-2.5 font-medium rounded-xl text-base ml-80 mt-7 text-white cursor-pointer">
            Book a demo
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;
