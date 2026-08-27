/* eslint-disable no-unused-vars */
import React from "react";
import Welcome from "./components/Welcome";
import WhyVisit from "./components/WhyVisit";
import TelegramBot from "./components/TelegramBot";
import Organizers from "./components/Organizers";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
const App = () => {
  return (
    <div className="app-container">
      <main>
        <Navbar />
        <Welcome />
        <WhyVisit />
        <TelegramBot />
        <Organizers />
        <Footer />
      </main>
    </div>
  );
};

export default App;
