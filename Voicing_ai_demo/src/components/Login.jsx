import React, { useState } from "react";

const Login = ({ onClose }) => {
  return (
    <div
      className="fixed min-h-screen inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={onClose}
    >
      {/*Modal box/ login  */}
      <div
        className="bg-white p-8 rounded-2xl shadow-lg w-[400px] relative "
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-2 cursor-pointer right-4 text-gray-500 hover:text-gray-800"
        >
          x
        </button>

        {/*Login Form  */}
        <h2 className="text-center font-semibold mb-6 text-2xl">Login</h2>
        <input
          type="text"
          placeholder="Username"
          className="w-full rounded p-2 mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 rounded p-2"
        />

        <button className="bg-blue-600 p-4 py-2 cursor-pointer text-white rounded-md  transition hover:bg-blue-700">
          {" "}
          Login
        </button>

        <p className="mt-4">
          Don't have an account?{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
