"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, MapPin } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [expandedCards, setExpandedCards] = useState<number[]>([])
  const [sortBy, setSortBy] = useState<'relevant' | 'newest' | 'highest' | 'lowest'>('relevant')
  const autoSlideRef = useRef<NodeJS.Timeout | null>(null)

  const testimonials = [
    {
      name: "Arjun Panicker",
      role: "4 reviews",
      image: "/user.png",
      rating: 5,
      date: "a week ago",
      isNew: true,
      isLocalGuide: false,
      quote: "I rarely write reviews, but my experience with Dr. Arjun Ramaswamy truly deserves a heartfelt mention. From the moment I stepped into his clinic, I felt a sense of calm and reassurance — a rarity in today's fast-paced medical world. Dr. Ramaswamy's approach is a blend of deep clinical expertise and genuine compassion. He took the time to listen intently, explain the diagnosis with remarkable clarity, and craft a treatment plan that was both thorough and tailored.",
    },
    {
      name: "Kala",
      role: "4 reviews",
      image: "/user.png",
      rating: 5,
      date: "a month ago",
      isNew: false,
      isLocalGuide: false,
      quote: "A gem of a doctor! We are consulting Dr Arjun Ramaswamy for my mother's lung issues and his treatment and support have been invaluable. He is very knowledgeable, compassionate and explains everything clearly to the patients. We are lucky to have him as our doctor.",
    },
    {
      name: "Anna Justin",
      role: "3 reviews",
      image: "/user.png",
      rating: 5,
      date: "a week ago",
      isNew: true,
      isLocalGuide: false,
      quote: "Dr. Arjun Ramaswamy doesn't just treat patients; he truly connects with them. His thoroughness and warmth made me feel I was in the best hands",
    },
    {
      name: "Sharat Mohan",
      role: "Local Guide · 12 reviews · 2 photos",
      image: "/user.png",
      rating: 5,
      date: "3 weeks ago",
      isNew: true,
      isLocalGuide: true,
      quote: "Gods gifted! So thankful to have these golden hands around. Dr Arjun's medication is flawless and wish him all the power to treat the one's",
    },
    {
      name: "Varsha Vinod",
      role: "7 reviews",
      image: "/user.png",
      rating: 5,
      date: "3 weeks ago",
      isNew: true,
      isLocalGuide: false,
      quote: "He is compassionate, patient, and highly skilled doctor ! He quickly resolved my wheezing and cold issues, allowing me to travel soon after. Grateful to have come across Dr. Arjun Ramaswamy.",
    },
    {
      name: "Nandhini Seshadri",
      role: "2 reviews",
      image: "/user.png",
      rating: 5,
      date: "a month ago",
      isNew: false,
      isLocalGuide: false,
      quote: "I went to show my mom for breathing difficulty. He was very polite to listen all her problems and his diagnosis and treatment is excellent.",
    },
    {
      name: "Manjeet G R",
      role: "Local Guide · 22 reviews",
      image: "/user.png",
      rating: 5,
      date: "4 months ago",
      isNew: false,
      isLocalGuide: true,
      quote: "Good natured doctor. Medicines prescribed were perfect. God bless you.",
    },
    {
      name: "MITALI KULKARNI",
      role: "Local Guide · 17 reviews",
      image: "/user.png",
      rating: 5,
      date: "10 months ago",
      isNew: false,
      isLocalGuide: true,
      quote: "My mother had consulted with Dr. Arjun Ramaswamy for her cough and cold. He listened to all her complaints patiently and was very warm towards her. Thank you so much Dr. Arjun Ramaswamy!",
    }
  ]

  const sortedTestimonials = [...testimonials].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case 'highest':
        return b.rating - a.rating
      case 'lowest':
        return a.rating - b.rating
      default:
        return 0
    }
  })

  // Show 1 testimonial on mobile, 2 on tablet, 3 on desktop
  const getVisibleCount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 768) return 1
      if (window.innerWidth < 1024) return 2
      return 3
    }
    return 3
  }

  const [visibleCount, setVisibleCount] = useState(getVisibleCount())

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount())
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const total = sortedTestimonials.length

  // Auto-slide logic
  useEffect(() => {
    if (!isPaused) {
      autoSlideRef.current = setTimeout(() => {
        setDirection(1)
        setCurrentIndex((prevIndex) => (prevIndex + 1) % total)
      }, 5000)
    }
    return () => {
      if (autoSlideRef.current) clearTimeout(autoSlideRef.current)
    }
  }, [currentIndex, isPaused, total])

  const next = () => {
    setDirection(1)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % total)
  }

  const prev = () => {
    setDirection(-1)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + total) % total)
  }

  // Get the testimonials to show based on screen size
  const getVisibleTestimonials = () => {
    return Array.from({ length: visibleCount }).map((_, i) => {
      return sortedTestimonials[(currentIndex + i) % total]
    })
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ))
  }

  const toggleExpand = (index: number) => {
    setExpandedCards(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-16 bg-white overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
            <span className="text-yellow-800">Patient</span> Reviews
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-400 mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <p className="max-w-3xl mx-auto text-gray-600 text-sm sm:text-base md:text-lg px-4">
            Read what our patients have to say about their experience with Dr. Arjun Ramaswamy.
          </p>
        </motion.div>

        {/* Sort Options */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant={sortBy === 'relevant' ? 'default' : 'outline'}
            onClick={() => setSortBy('relevant')}
            className="text-sm"
          >
            Most relevant
          </Button>
          <Button
            variant={sortBy === 'newest' ? 'default' : 'outline'}
            onClick={() => setSortBy('newest')}
            className="text-sm"
          >
            Newest
          </Button>
          <Button
            variant={sortBy === 'highest' ? 'default' : 'outline'}
            onClick={() => setSortBy('highest')}
            className="text-sm"
          >
            Highest rating
          </Button>
          <Button
            variant={sortBy === 'lowest' ? 'default' : 'outline'}
            onClick={() => setSortBy('lowest')}
            className="text-sm"
          >
            Lowest rating
          </Button>
        </div>

        <div
          className="relative max-w-5xl mx-auto group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {getVisibleTestimonials().map((testimonial, idx) => {
              const isExpanded = expandedCards.includes(idx)
              const shouldShowReadMore = testimonial.quote.length > 150
              
              return (
                <motion.div
                  key={testimonial.name + idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="h-full"
                >
                  <Card className="border border-gray-200 shadow-lg bg-white rounded-xl p-0 h-full flex flex-col">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-100">
                          <Image
                            src={testimonial.image || "/user.png"}
                            alt={testimonial.name}
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                              <p className="text-xs text-gray-500">{testimonial.role}</p>
                            </div>
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            {renderStars(testimonial.rating)}
                            {testimonial.isNew && (
                              <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                                New
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mt-1">{testimonial.date}</p>
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {isExpanded 
                            ? testimonial.quote 
                            : testimonial.quote.slice(0, 150) + (shouldShowReadMore ? '...' : '')}
                        </p>
                        {shouldShowReadMore && (
                          <button
                            onClick={() => toggleExpand(idx)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2 focus:outline-none"
                          >
                            {isExpanded ? 'Show Less' : 'Read More'}
                          </button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full border-gray-200 bg-white shadow-lg hover:bg-gray-50 z-10 transition-all duration-300 w-8 h-8 sm:w-10 sm:h-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rounded-full border-gray-200 bg-white shadow-lg hover:bg-gray-50 z-10 transition-all duration-300 w-8 h-8 sm:w-10 sm:h-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
          </Button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 sm:mt-8 md:mt-10 space-x-2 sm:space-x-3">
          {Array.from({ length: Math.ceil(sortedTestimonials.length / getVisibleCount()) }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1)
                setCurrentIndex(index * getVisibleCount())
              }}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 ${
                index === Math.floor(currentIndex / getVisibleCount()) ? "bg-yellow-500 scale-110" : "bg-gray-300"
              }`}
              aria-label={`Go to testimonial group ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
