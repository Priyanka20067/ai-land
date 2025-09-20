import React from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle, Users, Workflow, Zap } from "lucide-react";
import WorkflowSection from "./components/workflow" ;
import HeroSection from "./components/herosection";
import FeaturesSection from "./components/FeatureSection";
import Navbar from "./components/Navbar";


export default function LandingPage() {
  return (
    <div className="  text-white min-h-screen flex flex-col bg-gray-800">
    
      <Navbar />
      <HeroSection />
      <WorkflowSection />
      <FeaturesSection />
    </div>
  );
}
