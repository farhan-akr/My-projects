import React, { useRef, useState } from "react";
import health from "../assets/health.png";
import insurance from "../assets/insurance.png";
import retail from "../assets/shop.jpg";
import bank from "../assets/bank.jpg";
import airline from "../assets/airline.jpg";
import logistics from "../assets/logistics.png";

const Home = () => {
  const socketRef = useRef(null);
  const [openWidget, setopenwidget] = useState(false);
  const [message, setmessage] = useState([]);
  const handleConnect = () => {
    socketRef.current = new WebSocket("wss://ws.ifelse.io");

    socketRef.current.onopen = () => {
      console.log("connected");
      socketRef.current.send("hello from client");
    };

    socketRef.current.onmessage = (event) => {
      console.log("message:", event.data);
      setmessage((prev) => [...prev, event.data]);
    };

    socketRef.current.onerror = (err) => {
      console.error("socket error:", err);
    };

    socketRef.current.onclose = () => {
      console.log("closed");
    };
  };

  const industries = [
    {
      name: "Healthcare",
      image: health,
      description: {
        para1:
          "Manage patient well-being with personalized physical and mental wellness support from Voicing AI Agents.",
        para2:
          "Watch how a Voicing AI agent integrated with a medical centre offers post-operative care to a patient and understands concerns to provide solution and support.",
      },
    },
    {
      name: "Insurance",
      image: insurance,
      description: {
        para1: "Simplify policy inquiries and claims with Voicing AI Agents.",
        para2:
          "Watch how a Voicing AI agent helps customers file claims and update policies with ease.",
      },
    },
    {
      name: "Retail",
      image: retail,
      description: {
        para1: "Seamlessly manage orders and returns with Voicing AI Agents.",
        para2:
          "See how a Voicing AI agent transforms the shopping experience with quick order and return assistance.",
      },
    },
    {
      name: "Banking",
      image: bank,
      description: {
        para1:
          "Effortlessly handle account services and loan queries with Voicing AI Agents.",
        para2:
          "Discover how a Voicing AI agent simplifies account management and loan applications effortlessly.",
      },
    },
    {
      name: "Airline",
      image: airline,
      description: {
        para1: "Streamline flight bookings and updates with Voicing AI Agents.",
        para2:
          "Watch how a Voicing AI agent makes flight bookings and schedule changes seamless for travelers.",
      },
    },
    {
      name: "Logistics",
      image: logistics,
      description: {
        para1: "Easily manage global logistics with Voicing AI Agents.",
        para2:
          "See how a Voicing AI agent resolves delivery-related customer queries and ensures a smooth shipment.",
      },
    },
  ];
  const [isSelected, setisSelected] = useState(industries[0]);
  return (
    <div>
      <div>
        <main className="max-w-screen mx-auto px-4 ">
          <div>
            {" "}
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
            </p>{" "}
          </div>
          <div className="mt-7 flex justify-center gap-4">
            <button className="font-(family-name:--font-inter) bg-voicing-ai-blue px-4 py-2.5 font-medium rounded-xl text-base  text-white cursor-pointer">
              Book a Demo
            </button>
            <button
              onClick={() => {
                handleConnect();
                setopenwidget(true);
              }}
              className="font-(family-name:--font-inter)  bg-white border border-solid border-[#aaaaaa] rounded-xl  text-base px-4 py-2.5 cursor-pointer"
            >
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
          <div className="text-center mt-18">
            <h3 className="font-(family-name:--font-kumbhsans) font-semibold text-5xl text-heading-black">
              Safe, Private and Secure <br /> On-Prem Deployments.
            </h3>
            <p className="mt-6 opacity-50 text-[18px]">
              Voicing AI agents are designed with the highest commitment to
              trust, security, and compliance.
            </p>
          </div>
          <div className=" flex mt-20 gap-5 justify-center font-(family-name:--font-kumbhsans) font-semibold text-[18px]">
            <p className="border border-[#D3D3D3] rounded-3xl px-15 py-5  bg-[#FFFFFF]">
              SOC 2 Type 2 compliance
            </p>
            <p className="border border-[#D3D3D3] rounded-3xl px-15 py-5 bg-[#FFFFFF]">
              SAML SSO & SCIM
            </p>
            <p className="border border-[#D3D3D3] rounded-3xl px-15 py-5 bg-[#FFFFFF]">
              HIPPA compliance
            </p>
            <p className="border border-[#D3D3D3] rounded-3xl px-15 py-5 bg-[#FFFFFF]">
              On premise deployments
            </p>
          </div>
          <div className="text-center mt-25 bg-white py-5">
            <h3 className="font-(family-name:--font-kumbhsans) font-semibold text-5xl text-heading-black">
              Voices. Indistinguishable from Humans.{" "}
            </h3>
            <p className="mt-6 opacity-50 text-[18px]">
              Pushing the Status Quo of Realism & Fidelity for Incredible
              Interaction Experience.
            </p>
          </div>
          <div className="text-center mt-25 bg-white py-5">
            <h3 className="font-(family-name:--font-kumbhsans) font-semibold text-5xl text-heading-black">
              A Use case for every industry.{" "}
            </h3>
            <p className="mt-6 opacity-50 text-[18px]">
              One Platform, Endless Possibilities.
            </p>
          </div>
          {/* card sections */}
          <div className="flex justify-center gap-6 mt-15">
            {industries.map((item) => (
              <div
                key={item.name}
                onClick={() => setisSelected(item)} // when clicked, select that industry
                className={`flex items-center gap-2 border border-[#D3D3D3] px-4 py-2 rounded-3xl cursor-pointer transition-all duration-200
        ${
          isSelected.name === item.name
            ? "bg-voicing-ai-blue text-white"
            : "bg-white text-black hover:bg-voicing-ai-blue hover:text-white"
        }
      `}
              >
                <img src={item.image} alt={item.name} width={25} />
                <p className="font-(family-name:--font-kumbhsans) text-[25px] font-medium">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
          {isSelected && (
            <div className="flex justify-center mt-20 my-4">
              {" "}
              <div className="w-[45%] bg-[#F3F5F8] font-(family-name:--font-kumbhsans) font-semibold p-2 rounded-2xl px-10 py-10 flex  flex-col gap-4">
                {/* left side  */}{" "}
                <h2 className="text-[30px]">{isSelected.description.para1}</h2>
                <p className="font-medium opacity-50">
                  {isSelected.description.para2}
                </p>
              </div>
            </div>
          )}

          {openWidget && (
            <div className="fixed bottom-6 right-6 w-80 rounded-xl h-96 flex flex-col border border-gray-300 bg-white">
              <div className="flex justify-between items-center px-4 py-2 bg-voicing-ai-blue text-white rounded-t-xl">
                <p className="font-semibold">Sales Assistant</p>
                <button
                  className="cursor-pointer"
                  onClick={() => setopenwidget(false)}
                >
                  X
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {message.length === 0 && <p>Connecting...</p>}

                {message.map((msg, i) => (
                  <div key={i} className="bg-gray-100 p-2 rounded">
                    {msg}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;
