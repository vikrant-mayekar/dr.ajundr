"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, HeartPulse, Stethoscope, ArrowRight } from "lucide-react"
import AutoScrollingServices from "@/components/AutoScrollingServices"
import { SidebarServices } from "@/components/sidebar-service"

export default function ObstructiveSleepApneaClient() {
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
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Obstructive Sleep Apnea (OSA) Treatment in Navi Mumbai</h1>
              <p className="text-lg md:text-xl mb-8">
                Expert Care for Better Sleep and Healthier Life
              </p>
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full px-8">
                <Link href="/appointment">Book an Appointment</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
      <AutoScrollingServices />
      <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-cyan-900/20 via-cyan-600/20 to-cyan-900/20">
        <div className="container mx-auto">
          <img src="/services/11.webp" alt="Services" className="w-full h-auto rounded-lg shadow-lg position-center top-0 left-0 mb-4" />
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
                <h2 className="text-2xl font-bold mb-4">What Is Obstructive Sleep Apnea?</h2>
                <p className="text-gray-600">
                  At our clinic, we provide comprehensive diagnosis and treatment for Obstructive Sleep Apnea (OSA)—a serious sleep disorder where breathing repeatedly stops and starts during sleep. With proper care, you can enjoy better sleep quality and improved overall health.
                </p>
              </div>
              <img
                src="/services/6.1.webp"
                alt="6-Minute Walk Test"
                className="w-full h-[200px] rounded-lg shadow-lg object-cover object-center mb-4"
              />
              {/* Symptoms Section */}
              <div className="mb-4 bg-gray-100 p-4 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Common Symptoms of OSA</h2>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Loud snoring</li>
                  <li>Episodes of breathing cessation during sleep</li>
                  <li>Gasping or choking during sleep</li>
                  <li>Morning headaches</li>
                  <li>Excessive daytime sleepiness</li>
                  <li>Difficulty concentrating</li>
                  <li>Mood changes</li>
                </ul>
              </div>

              {/* Treatment Services Section */}
              <div className="mb-4 bg-gray-100 p-4 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Our OSA Treatment Services</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Comprehensive Diagnosis</h3>
                    <ul className="list-disc pl-6 text-gray-600 space-y-2">
                      <li>Sleep study (polysomnography)</li>
                      <li>Home sleep apnea testing</li>
                      <li>Physical examination</li>
                      <li>Medical history review</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Treatment Options</h3>
                    <ul className="list-disc pl-6 text-gray-600 space-y-2">
                      <li>CPAP therapy</li>
                      <li>BiPAP therapy</li>
                      <li>Oral appliance therapy</li>
                      <li>Lifestyle modifications</li>
                      <li>Surgical options when necessary</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Why Choose Us Section */}
              <div className="mb-4 bg-gray-100 p-4 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Experienced sleep medicine specialists</li>
                  <li>State-of-the-art diagnostic equipment</li>
                  <li>Personalized treatment plans</li>
                  <li>Ongoing support and follow-up care</li>
                  <li>Convenient location in Navi Mumbai</li>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Sleep Better?</h2>
            <p className="text-lg mb-8 text-gray-300">
              Schedule your consultation with Dr. Arjun Ramaswamy today and take the first step towards improved
              sleep quality and better health.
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