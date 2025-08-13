import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Calendar, Clock, MapPin, Users, Waves, Trophy, Star, Phone, Mail, Award, Target, Heart, Sun, Droplets } from 'lucide-react'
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
    <div className="min-h-screen obsidian-bg sandy-beige">
      {/* Hero Carousel Section */}
      <section className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="relative obsidian-bg sandy-beige overflow-hidden">
                  <div className="absolute inset-0">
                    <Image
                      src={slide.image || "/placeholder.svg"}
                      alt="Swimming pool"
                      fill
                      className="object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-obsidian-900/60 via-obsidian-700/60 to-obsidian-500/60"></div>
                  </div>
                  <div className="relative container mx-auto px-4 py-20 lg:py-28">
                    <div className="max-w-4xl mx-auto text-center">
                      <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                        {slide.title}
                      </h1>
                      <p className="text-xl md:text-2xl mb-8 text-sandy-beige-200 drop-shadow-md">
                        {slide.subtitle}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="stone-texture sandy-beige hover:bg-desert-stone shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                          {slide.cta1}
                        </Button>
                        <Button size="lg" variant="outline" className="border-2 border-sandy-beige sandy-beige hover:stone-texture hover:sandy-beige bg-transparent backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                          {slide.cta2}
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-obsidian to-transparent"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 bg-sandy-beige/20 border-sandy-beige/30 text-sandy-beige hover:bg-sandy-beige/30 backdrop-blur-sm" />
          <CarouselNext className="right-4 bg-sandy-beige/20 border-sandy-beige/30 text-sandy-beige hover:bg-sandy-beige/30 backdrop-blur-sm" />
        </Carousel>
      </section>

      {/* About Section */}
      <section className="py-12 lg:py-16 obsidian-bg sandy-beige">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold sandy-beige mb-4">
              About Fast Lane Swimming
            </h2>
            <div className="geometric-divider mx-auto mb-6"></div>
            <p className="text-lg text-sandy-beige-300 leading-relaxed">
              For over three decades, Fast Lane Swimming has been the premier destination for swimming lessons, 
              competitive training, and aquatic programs. Our experienced instructors and state-of-the-art facilities 
              provide a safe, supportive environment for swimmers of all ages and abilities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <CardHeader className="pb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-desert-sun via-desert-stone to-desert-shadow rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Droplets className="w-10 h-10 text-sandy-beige desert-icon" />
                </div>
                <CardTitle className="text-xl sandy-beige">Expert Instruction</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sandy-beige-300">
                  Certified instructors with years of experience in teaching swimming techniques and water safety.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <CardHeader className="pb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-desert-sun via-desert-stone to-desert-shadow rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Trophy className="w-10 h-10 text-sandy-beige desert-icon" />
                </div>
                <CardTitle className="text-xl sandy-beige">Competitive Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sandy-beige-300">
                  Our competitive squads have produced numerous state and national champions across all age groups.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <CardHeader className="pb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-desert-sun via-desert-stone to-desert-shadow rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Users className="w-10 h-10 text-sandy-beige desert-icon" />
                </div>
                <CardTitle className="text-xl sandy-beige">Community Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sandy-beige-300">
                  Building a strong swimming community through inclusive programs and family-friendly activities.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 lg:py-24 obsidian-bg sandy-beige">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold sandy-beige mb-6">
              Our Programs
            </h2>
            <div className="geometric-divider mx-auto mb-8"></div>
            <p className="text-lg text-sandy-beige-300 max-w-2xl mx-auto leading-relaxed">
              From beginner lessons to elite competitive training, we offer comprehensive programs 
              tailored to every swimmer's needs and goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/children-swimming-lesson.png"
                  alt="Learn to Swim"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-desert-stone hover:bg-desert-shadow text-sandy-beige">Ages 3+</Badge>
              </div>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl sandy-beige flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-desert-water desert-icon" />
                  Learn to Swim
                </CardTitle>
                <CardDescription className="text-sandy-beige-300">
                  Fundamental swimming skills for beginners
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-sandy-beige-300 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Clock className="w-4 h-4 text-desert-sun desert-icon" />
                    <span>30-45 minute sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Users className="w-4 h-4 text-desert-water desert-icon" />
                    <span>Small class sizes (max 6)</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Calendar className="w-4 h-4 text-desert-sun desert-icon" />
                    <span>Flexible scheduling</span>
                  </div>
                </div>
                <Button className="w-full stone-texture sandy-beige hover:bg-desert-stone shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/competitive-swimming-training.png"
                  alt="Club Squads"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-desert-stone hover:bg-desert-shadow text-sandy-beige">Ages 8+</Badge>
              </div>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl sandy-beige flex items-center gap-2">
                  <Award className="w-5 h-5 text-desert-sun desert-icon" />
                  Club Squads
                </CardTitle>
                <CardDescription className="text-sandy-beige-300">
                  Competitive training for aspiring swimmers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-sandy-beige-300 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Clock className="w-4 h-4 text-desert-sun desert-icon" />
                    <span>1-2 hour sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Trophy className="w-4 h-4 text-desert-water desert-icon" />
                    <span>Competition opportunities</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Star className="w-4 h-4 text-desert-sun desert-icon" />
                    <span>Performance tracking</span>
                  </div>
                </div>
                <Button className="w-full stone-texture sandy-beige hover:bg-desert-stone shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  Join Squad
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-0 shadow-lg overflow-hidden bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/adult-swim-fitness.png"
                  alt="Adult Programs"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-desert-stone hover:bg-desert-shadow text-sandy-beige">18+</Badge>
              </div>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl sandy-beige flex items-center gap-2">
                  <Target className="w-5 h-5 text-desert-water desert-icon" />
                  Adult Programs
                </CardTitle>
                <CardDescription className="text-sandy-beige-300">
                  Swimming lessons and fitness programs for adults
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-sandy-beige-300 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Clock className="w-4 h-4 text-desert-sun desert-icon" />
                    <span>45-60 minute sessions</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Users className="w-4 h-4 text-desert-water desert-icon" />
                    <span>Group & private options</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Waves className="w-4 h-4 text-desert-sun desert-icon" />
                    <span>All skill levels welcome</span>
                  </div>
                </div>
                <Button className="w-full stone-texture sandy-beige hover:bg-desert-stone shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-16 lg:py-24 obsidian-bg sandy-beige">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold sandy-beige mb-6">
              Our Locations
            </h2>
            <div className="geometric-divider mx-auto mb-8"></div>
            <p className="text-lg text-sandy-beige-300 max-w-2xl mx-auto leading-relaxed">
              Conveniently located facilities with modern amenities and professional instruction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/modern-olympic-pool-exterior.png"
                  alt="Surrey Park Aquatic Centre"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/60 to-transparent"></div>
              </div>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl sandy-beige">
                  <MapPin className="w-5 h-5 text-desert-sun desert-icon" />
                  Surrey Park Aquatic Centre
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sandy-beige-300 font-medium">123 Swimming Lane, Surrey Park VIC 3127</p>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Phone className="w-4 h-4 text-desert-water desert-icon" />
                    <span className="text-sandy-beige-300">(03) 9123 4567</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Mail className="w-4 h-4 text-desert-sun desert-icon" />
                    <span className="text-sandy-beige-300">info@surreypark.org.au</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-semibold mb-4 sandy-beige">Facilities:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-sandy-beige-300">
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-sun rounded-full"></div>
                        <span>50m Olympic pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-water rounded-full"></div>
                        <span>25m training pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-sun rounded-full"></div>
                        <span>Toddler splash area</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-water rounded-full"></div>
                        <span>Modern changing rooms</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg overflow-hidden bg-gradient-to-br from-obsidian-200 to-obsidian-100/50">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/community-pool-families.png"
                  alt="Community Pool"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/60 to-transparent"></div>
              </div>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl sandy-beige">
                  <MapPin className="w-5 h-5 text-desert-water desert-icon" />
                  Community Pool
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sandy-beige-300 font-medium">456 Community Drive, Surrey Hills VIC 3127</p>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Phone className="w-4 h-4 text-desert-sun desert-icon" />
                    <span className="text-sandy-beige-300">(03) 9123 4568</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-obsidian-300/50 rounded-lg border border-desert-stone/20">
                    <Mail className="w-4 h-4 text-desert-water desert-icon" />
                    <span className="text-sandy-beige-300">community@surreypark.org.au</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-semibold mb-4 sandy-beige">Facilities:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-sandy-beige-300">
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-water rounded-full"></div>
                        <span>25m heated pool</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-sun rounded-full"></div>
                        <span>Learn-to-swim area</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-water rounded-full"></div>
                        <span>Accessible facilities</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-obsidian-400/30 rounded border border-desert-stone/10">
                        <div className="w-2 h-2 bg-desert-sun rounded-full"></div>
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
      <section className="py-16 lg:py-24 obsidian-bg sandy-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/sunset-pool.png"
            alt="Swimming pool"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-obsidian-900/80 via-obsidian-700/80 to-obsidian-500/80"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold sandy-beige mb-6 drop-shadow-lg">
            Ready to Swim Fast Lane?
          </h2>
          <div className="geometric-divider mx-auto mb-8"></div>
          <p className="text-xl mb-10 text-sandy-beige-300 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
            Join the Fast Lane Swimming community today and start your aquatic journey with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="stone-texture sandy-beige hover:bg-desert-stone shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Book Your First Lesson
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-sandy-beige sandy-beige hover:stone-texture hover:sandy-beige bg-transparent backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
