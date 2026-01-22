"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, HeartPulse, Stethoscope, ArrowRight } from "lucide-react"
import AutoScrollingServices from "@/components/AutoScrollingServices"
import { SidebarServices } from "@/components/sidebar-service"


export default function PulmonaryFunctionTestPage() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <main className="flex min-h-screen flex-col">
      {/* Banner Section */}
      <section className="relative w-full h-[400px] md:h-[500px]">
                  {/* Mobile Image */}
  <Image
    src="/services/1.1.webp"
    alt="Asthma Care Mobile"
    fill
    className="object-cover object-center block sm:hidden"
    priority
    sizes="100vw"
  />
  {/* Tablet/Desktop Image */}
  <Image
    src="/services/1.1.webp"
    alt="Asthma Care"
    fill
    className="object-cover object-center hidden sm:block"
    priority
    sizes="(min-width: 640px) 100vw, 0vw"
  />
        <div className="absolute inset-0 bg-black/50 flex items-center">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
            <motion.div
              className="text-white max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Pulmonary Function Test</h1>
              <p className="text-lg md:text-xl mb-8">
                Comprehensive lung function testing to assess your respiratory health and diagnose pulmonary conditions.
              </p>
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full px-8">
                <Link href="/appointment">Book a Test</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
      <AutoScrollingServices />
      <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-cyan-900/20 via-cyan-600/20 to-cyan-900/20">
      <div className="container mx-auto">
        <img src="/services/8.webp" alt="Services" className="w-full h-auto rounded-lg shadow-lg position-center top-0 left-0 mb-4" />
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-1/4 rounded-lg p-4">
              <h2 className="text-xl font-semibold mb-4">Services</h2>
              <SidebarServices />
            </div>

          {/* Content Area */}
          <div className="w-full md:w-3/4 bg-white rounded-lg shadow-lg p-6">
            {/* Introduction */}
            <div className="mb-4 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">What Is a Pulmonary Function Test?</h2>
              <p className="text-gray-600">
                At our clinic, we offer advanced Pulmonary Function Tests (PFTs) to evaluate lung capacity, airflow, and respiratory efficiency. Whether you're experiencing breathing difficulties or managing a chronic condition like asthma, COPD, or interstitial lung disease, PFTs are essential for accurate diagnosis and monitoring.
              </p>
              <p className="text-gray-600 mt-4">
                A Pulmonary Function Test (PFT) is a non-invasive diagnostic test that measures how well your lungs are working. It helps identify lung volume and capacity, airflow obstruction or restriction, and gas exchange efficiency. PFTs are often used to diagnose or monitor asthma, COPD, ILD, pulmonary fibrosis, occupational lung diseases, and more.
              </p>
            </div>
            <img
  src="/services/6.1.webp"
  alt="6-Minute Walk Test"
  className="w-full h-[200px] rounded-lg shadow-lg object-cover object-center mb-4"
/>
            {/* When to Get Tested */}
            <div className="mb-4 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">When Should You Get a PFT?</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Shortness of breath</li>
                <li>Chronic cough</li>
                <li>Wheezing or chest tightness</li>
                <li>Difficulty exercising</li>
                <li>Monitoring of a known lung condition</li>
                <li>Pre-operative evaluation for lung or cardiac surgery</li>
              </ul>
            </div>

            {/* Types of Tests */}
            <div className="mb-4 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Types of Pulmonary Function Tests We Offer</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Spirometry</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Measures how much air you can inhale and exhale</li>
                    <li>Detects airway obstruction (as in asthma or COPD)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Lung Volume Measurement</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Determines total lung capacity</li>
                    <li>Identifies restrictive lung diseases (like ILD)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Diffusion Capacity Test (DLCO)</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Measures how well oxygen passes from lungs to blood</li>
                    <li>Useful for detecting early lung damage</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Bronchodilator Reversibility Testing</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Assesses response to asthma medication</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="mb-4 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">What to Expect During a PFT</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>The test is painless and non-invasive</li>
                <li>Takes about 30 to 45 minutes</li>
                <li>You'll breathe into a mouthpiece connected to a computer</li>
                <li>Performed under expert supervision to ensure accuracy and comfort</li>
              </ul>
            </div>

            {/* Why Choose Us */}
            <div className="mb-4 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Why Choose Us for Your PFT?</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Advanced, calibrated equipment</li>
                <li>Trained respiratory therapists and pulmonologists</li>
                <li>Same-day appointments available</li>
                <li>Accurate reports with physician interpretation</li>
                <li>Seamless coordination with your treatment plan</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      </section>
       {/* CTA Section */}
     <section className="w-full py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-black to-black/90 text-white">
        <div className="container mx-auto">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Breathe Better?</h2>
            <p className="text-lg mb-8 text-gray-300">
              Schedule your consultation with Dr. Arjun Ramaswamy today and take the first step towards improved
              respiratory health.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-yellow-500 text-black hover:bg-yellow-600 rounded-full px-10 py-6 text-lg"
            >
              <Link href="/appointment">Book Your Appointment</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  )
} 