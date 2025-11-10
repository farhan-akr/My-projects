import React from "react";

const Home = () => {
  return (
    <div>
      <div>
        <main className="max-w-screen-xl mx-auto px-4">
          <h1 className="text-center font-(family-name:--font-kumbhsans) font-semibold mt-30 text-7xl text-heading-black">
            Enterprise Grade Voice{" "}
            <span className="ai-agent text-gradient">AI Agents.</span> <br />
          </h1>
          <p className=" text-center font-(family-name:--font-kumbhsans) font-semibold  text-7xl text-heading-black">
            Put to Action.
          </p>
          <p className="font-(family-name:--font-kumbhsans) text-center mt-10 text-xl font-medium opacity-40">
            Get Into AI Phone Calls with Human-like Voice AI Agents that
            Automate Customer Calls and Take Actions.
          </p>
          <div className="mt-7 flex justify-center gap-4">
            <button className="font-(family-name:--font-inter) bg-voicing-ai-blue px-4 py-2.5 font-medium rounded-xl text-base  text-white cursor-pointer">
              Book a Demo
            </button>
            <button className="font-(family-name:--font-inter)  bg-white border border-solid border-[#aaaaaa] rounded-xl  text-base px-4 py-2.5 cursor-pointer">
              Talk to Sales
            </button>
          </div>

          <div className="text-center">
            <p className="font-(family-name:--font-kumbhsans) text-heading-black font-semibold text-[51px] mt-20">
              Human-like Conversations, <br />
              Superhuman Capabilities.
            </p>

            <p className="opacity-50 text-[19px] mt-4">
              Proprietary Large Action Models to Take Actions 10X Faster.
            </p>
          </div>

          <div className="mt-15 text-center">
            <h1 className="font-(family-name:--font-kumbhsans) font-semibold text-5xl text-heading-black">
              Built For Specific Enterprise Needs.
            </h1>
            <p className="mt-6 opacity-50 text-[18px]">
              Effortlessly automate customer-facing tasks with a human touch,
              tailored to meet the unique <br /> nuances and requirements of
              every industry.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
