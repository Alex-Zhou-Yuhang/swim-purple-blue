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
    <div className="min-h-screen bg-gradient-to-br from-[#0B1215] to-[#101720]">
      {/* Hero Carousel Section */}
      <section className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="relative bg-gradient-to-br from-[#0B1215] via-[#101720] to-[#0F1419] text-white overflow-hidden">
                  <div className="absolute inset-0">
                    <Image
                      src={slide.image || "/placeholder.svg"}
                      alt="Swimming pool"
                      fill
                      className="object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0B1215]/80 via-[#101720]/60 to-[#0F1419]/80"></div>
                  </div>
                  <div className="relative container mx-auto px-4 py-20 lg:py-28">
                    <div className="max-w-4xl mx-auto text-center">
                      <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                        {slide.title}
                      </h1>
                      <p className="text-xl md:text-2xl mb-8 text-[#F0F4F8]/90 drop-shadow-md">
                        {slide.subtitle}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-medium">
                          {slide.cta1}
                        </Button>
                        <Button size="lg" variant="outline" className="frosted-glass border-2 border-[#F0F4F8]/30 text-[#F0F4F8] hover:bg-[#F0F4F8]/10 hover:border-[#2DD4BF] hover:text-[#2DD4BF] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-medium">
                          {slide.cta2}
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0B1215] to-transparent wave-pattern"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 frosted-glass border-[#F0F4F8]/30 text-[#F0F4F8] hover:bg-[#2DD4BF]/20 hover:border-[#2DD4BF] hover:text-[#2DD4BF]" />
          <CarouselNext className="right-4 frosted-glass border-[#F0F4F8]/30 text-[#F0F4F8] hover:bg-[#2DD4BF]/20 hover:border-[#2DD4BF] hover:text-[#2DD4BF]" />
        </Carousel>
      </section>

      {/* About Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-[#0B1215] to-[#101720] relative">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#F0F4F8]/95 mb-4">
              About Fast Lane Swimming
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#2DD4BF] to-[#2DD4BF]/60 mx-auto mb-6"></div>
            <p className="text-lg text-[#F0F4F8]/70 leading-relaxed">
              For over three decades, Fast Lane Swimming has been the premier destination for swimming lessons, 
              competitive training, and aquatic programs. Our experienced instructors and state-of-the-art facilities 
              provide a safe, supportive environment for swimmers of all ages and abilities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg frosted-glass">
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#2DD4BF] to-[#2DD4BF]/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Waves className="w-10 h-10 text-[#0B1215]" />
                </div>
                <CardTitle className="text-xl text-[#F0F4F8]/95">Expert Instruction</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-[#F0F4F8]/70">
                  Certified instructors with years of experience in teaching swimming techniques and water safety.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg frosted-glass">
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#2DD4BF] to-[#2DD4BF]/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Trophy className="w-10 h-10 text-[#0B1215]" />
                </div>
                <CardTitle className="text-xl text-[#F0F4F8]/95">Competitive Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-[#F0F4F8]/70">
                  Our competitive squads have produced numerous state and national champions across all age groups.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg frosted-glass">
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#2DD4BF] to-[#2DD4BF]/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Users className="w-10 h-10 text-[#0B1215]" />
                </div>
                <CardTitle className="text-xl text-[#F0F4F8]/95">Community Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-[#F0F4F8]/70">
                  Building a strong swimming community through inclusive programs and family-friendly activities.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 wave-pattern"></div>
      </section>

      {/* Programs Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-[#101720] via-[#0F1419] to-[#0B1215] relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#F0F4F8]/95 mb-4">
              Our Programs
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#2DD4BF] to-[#2DD4BF]/60 mx-auto mb-6"></div>
            <p className="text-lg text-[#F0F4F8]/70 max-w-2xl mx-auto">
              From beginner lessons to elite competitive training, we offer comprehensive programs 
              tailored to every swimmer's needs and goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden frosted-glass">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/children-swimming-lesson.png"
                  alt="Learn to Swim"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1215]/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90">Ages 3+</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-[#F0F4F8]/95 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#2DD4BF]" />
                  Learn to Swim
                </CardTitle>
                <CardDescription className="text-[#F0F4F8]/70">
                  Fundamental swimming skills and water safety for beginners
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-[#F0F4F8]/70 mb-4">
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Clock className="w-4 h-4 text-[#2DD4BF]" />
                    <span>30-45 minute sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Users className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Small class sizes (max 6)</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Calendar className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Flexible scheduling</span>
                  </div>
                </div>
                <Button className="w-full bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90 shadow-lg hover:shadow-xl transition-all duration-300">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden frosted-glass">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/competitive-swimming-training.png"
                  alt="Club Squads"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1215]/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90">Ages 8+</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-[#F0F4F8]/95 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#2DD4BF]" />
                  Club Squads
                </CardTitle>
                <CardDescription className="text-[#F0F4F8]/70">
                  Competitive training for aspiring swimmers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-[#F0F4F8]/70 mb-4">
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Clock className="w-4 h-4 text-[#2DD4BF]" />
                    <span>1-2 hour sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Trophy className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Competition opportunities</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Star className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Performance tracking</span>
                  </div>
                </div>
                <Button className="w-full bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90 shadow-lg hover:shadow-xl transition-all duration-300">
                  Join Squad
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden frosted-glass">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/adult-swim-fitness.png"
                  alt="Adult Programs"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1215]/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90">18+</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-[#F0F4F8]/95 flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#2DD4BF]" />
                  Adult Programs
                </CardTitle>
                <CardDescription className="text-[#F0F4F8]/70">
                  Swimming lessons and fitness programs for adults
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-[#F0F4F8]/70 mb-4">
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Clock className="w-4 h-4 text-[#2DD4BF]" />
                    <span>45-60 minute sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Users className="w-4 h-4 text-[#2DD4BF]" />
                    <span>Group & private options</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Waves className="w-4 h-4 text-[#2DD4BF]" />
                    <span>All skill levels welcome</span>
                  </div>
                </div>
                <Button className="w-full bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90 shadow-lg hover:shadow-xl transition-all duration-300">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 wave-pattern"></div>
      </section>

      {/* Locations Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-[#0B1215] to-[#101720] relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#F0F4F8]/95 mb-4">
              Our Locations
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#2DD4BF] to-[#2DD4BF]/60 mx-auto mb-6"></div>
            <p className="text-lg text-[#F0F4F8]/70 max-w-2xl mx-auto">
              Conveniently located facilities with modern amenities and professional instruction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden frosted-glass">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/modern-olympic-pool-exterior.png"
                  alt="Surrey Park Aquatic Centre"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1215]/60 to-transparent"></div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-xl text-[#F0F4F8]/95">
                  <MapPin className="w-5 h-5 text-[#2DD4BF]" />
                  Surrey Park Aquatic Centre
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-[#F0F4F8]/80 font-medium">123 Swimming Lane, Surrey Park VIC 3127</p>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Phone className="w-4 h-4 text-[#2DD4BF]" />
                    <span className="text-[#F0F4F8]/70">(03) 9123 4567</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Mail className="w-4 h-4 text-[#2DD4BF]" />
                    <span className="text-[#F0F4F8]/70">info@surreypark.org.au</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-semibold mb-3 text-[#F0F4F8]/95">Facilities:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-[#F0F4F8]/70">
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>50m Olympic pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>25m training pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>Toddler splash area</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>Modern changing rooms</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden frosted-glass">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/community-pool-families.png"
                  alt="Community Pool"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1215]/60 to-transparent"></div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-xl text-[#F0F4F8]/95">
                  <MapPin className="w-5 h-5 text-[#2DD4BF]" />
                  Community Pool
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-[#F0F4F8]/80 font-medium">456 Community Drive, Surrey Hills VIC 3127</p>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Phone className="w-4 h-4 text-[#2DD4BF]" />
                    <span className="text-[#F0F4F8]/70">(03) 9123 4568</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[#2DD4BF]/10 rounded-lg">
                    <Mail className="w-4 h-4 text-[#2DD4BF]" />
                    <span className="text-[#F0F4F8]/70">community@surreypark.org.au</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-semibold mb-3 text-[#F0F4F8]/95">Facilities:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-[#F0F4F8]/70">
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>25m heated pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>Learn-to-swim area</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>Accessible facilities</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-[#2DD4BF]/10 rounded">
                        <div className="w-2 h-2 bg-[#2DD4BF] rounded-full"></div>
                        <span>Parking available</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 wave-pattern"></div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-[#0B1215] via-[#101720] to-[#0F1419] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/sunset-pool.png"
            alt="Swimming pool"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg text-[#F0F4F8]/95">
            Ready to Swim Fast Lane?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2DD4BF] to-[#2DD4BF]/60 mx-auto mb-6"></div>
          <p className="text-xl mb-8 text-[#F0F4F8]/80 max-w-2xl mx-auto drop-shadow-md">
            Join the Fast Lane Swimming community today and start your aquatic journey with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#2DD4BF] text-[#0B1215] hover:bg-[#2DD4BF]/90 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Book Your First Lesson
            </Button>
            <Button size="lg" variant="outline" className="frosted-glass border-2 border-[#F0F4F8]/30 text-[#F0F4F8] hover:bg-[#F0F4F8]/10 hover:border-[#2DD4BF] hover:text-[#2DD4BF] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
