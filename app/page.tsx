import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Calendar, Clock, MapPin, Users, Waves, Trophy, Star, Phone, Mail, Award, Target, Heart } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  const heroSlides = [
    {
      title: "Fast Lane Swimming",
      subtitle: "Excellence in aquatic education and competitive swimming since 1990",
      cta1: "Book a Lesson",
      cta2: "Learn More",
      background: "from-blue-500 via-purple-600 to-indigo-700",
      image: "/modern-pool.png"
    },
    {
      title: "Elite Training Programs",
      subtitle: "Join our competitive squads and train with state champions",
      cta1: "Join Squad",
      cta2: "View Programs",
      background: "from-purple-500 via-indigo-600 to-blue-700",
      image: "/placeholder-c2npy.png"
    },
    {
      title: "Learn to Swim",
      subtitle: "Safe, fun, and effective swimming lessons for all ages",
      cta1: "Start Learning",
      cta2: "Book Trial",
      background: "from-indigo-500 via-blue-600 to-purple-700",
      image: "/children-swimming-lesson.png"
    },
    {
      title: "State-of-the-Art Facilities",
      subtitle: "Modern pools and equipment for the ultimate swimming experience",
      cta1: "Tour Facilities",
      cta2: "Contact Us",
      background: "from-blue-600 via-indigo-600 to-purple-600",
      image: "/luxury-pool-modern.png"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Carousel Section */}
      <section className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className={`relative bg-gradient-to-br ${slide.background} text-white overflow-hidden`}>
                  <div className="absolute inset-0">
                    <Image
                      src={slide.image || "/placeholder.svg"}
                      alt="Swimming pool"
                      fill
                      className="object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-purple-900/60 to-indigo-900/60"></div>
                  </div>
                  <div className="relative container mx-auto px-4 py-20 lg:py-28">
                    <div className="max-w-4xl mx-auto text-center">
                      <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                        {slide.title}
                      </h1>
                      <p className="text-xl md:text-2xl mb-8 text-blue-100 drop-shadow-md">
                        {slide.subtitle}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                          {slide.cta1}
                        </Button>
                        <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-700 bg-transparent backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                          {slide.cta2}
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm" />
          <CarouselNext className="right-4 bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm" />
        </Carousel>
      </section>

      {/* About Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-white to-blue-50/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About Fast Lane Swimming
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 leading-relaxed">
              For over three decades, Fast Lane Swimming has been the premier destination for swimming lessons, 
              competitive training, and aquatic programs. Our experienced instructors and state-of-the-art facilities 
              provide a safe, supportive environment for swimmers of all ages and abilities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-white to-blue-50/50">
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Waves className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl text-gray-800">Expert Instruction</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Certified instructors with years of experience in teaching swimming techniques and water safety.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-white to-purple-50/50">
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 via-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl text-gray-800">Competitive Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Our competitive squads have produced numerous state and national champions across all age groups.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-white to-indigo-50/50">
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 via-indigo-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl text-gray-800">Community Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Building a strong swimming community through inclusive programs and family-friendly activities.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-blue-50 via-purple-50/30 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Programs
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From beginner lessons to elite competitive training, we offer comprehensive programs 
              tailored to every swimmer's needs and goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden bg-white">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/children-swimming-lesson.png"
                  alt="Learn to Swim"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-blue-500 hover:bg-blue-600">Ages 3+</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-gray-800 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-blue-500" />
                  Learn to Swim
                </CardTitle>
                <CardDescription>
                  Fundamental swimming skills and water safety for beginners
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span>30-45 minute sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span>Small class sizes (max 6)</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-indigo-50 rounded-lg">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    <span>Flexible scheduling</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden bg-white">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/competitive-swimming-training.png"
                  alt="Club Squads"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-purple-500 hover:bg-purple-600">Ages 8+</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-gray-800 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-500" />
                  Club Squads
                </CardTitle>
                <CardDescription>
                  Competitive training for aspiring swimmers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                    <Clock className="w-4 h-4 text-purple-500" />
                    <span>1-2 hour sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-indigo-50 rounded-lg">
                    <Trophy className="w-4 h-4 text-indigo-500" />
                    <span>Competition opportunities</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                    <Star className="w-4 h-4 text-blue-500" />
                    <span>Performance tracking</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300">
                  Join Squad
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden bg-white">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/adult-swim-fitness.png"
                  alt="Adult Programs"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-indigo-500 hover:bg-indigo-600">18+</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-gray-800 flex items-center gap-2">
                  <Target className="w-5 h-5 text-indigo-500" />
                  Adult Programs
                </CardTitle>
                <CardDescription>
                  Swimming lessons and fitness programs for adults
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-3 p-2 bg-indigo-50 rounded-lg">
                    <Clock className="w-4 h-4 text-indigo-500" />
                    <span>45-60 minute sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span>Group & private options</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                    <Waves className="w-4 h-4 text-purple-500" />
                    <span>All skill levels welcome</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-white to-blue-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Locations
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conveniently located facilities with modern amenities and professional instruction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden bg-white">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/modern-olympic-pool-exterior.png"
                  alt="Surrey Park Aquatic Centre"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Surrey Park Aquatic Centre
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600 font-medium">123 Swimming Lane, Surrey Park VIC 3127</p>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                    <Phone className="w-4 h-4 text-blue-500" />
                    <span className="text-gray-600">(03) 9123 4567</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                    <Mail className="w-4 h-4 text-purple-500" />
                    <span className="text-gray-600">info@surreypark.org.au</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-semibold mb-3 text-gray-800">Facilities:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>50m Olympic pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>25m training pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-indigo-50 to-blue-50 rounded">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                        <span>Toddler splash area</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Modern changing rooms</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden bg-white">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/community-pool-families.png"
                  alt="Community Pool"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent"></div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  Community Pool
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600 font-medium">456 Community Drive, Surrey Hills VIC 3127</p>
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                    <Phone className="w-4 h-4 text-purple-500" />
                    <span className="text-gray-600">(03) 9123 4568</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-indigo-50 rounded-lg">
                    <Mail className="w-4 h-4 text-indigo-500" />
                    <span className="text-gray-600">community@surreypark.org.au</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-semibold mb-3 text-gray-800">Facilities:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>25m heated pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-indigo-50 to-blue-50 rounded">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                        <span>Learn-to-swim area</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Accessible facilities</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gradient-to-r from-purple-50 to-indigo-50 rounded">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Parking available</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/sunset-pool.png"
            alt="Swimming pool"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg">
            Ready to Swim Fast Lane?
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto drop-shadow-md">
            Join the Fast Lane Swimming community today and start your aquatic journey with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Book Your First Lesson
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-700 bg-white/10 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
