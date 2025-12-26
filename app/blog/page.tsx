"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, ArrowRight, ChevronLeft, ChevronRight, Eye } from "lucide-react"

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll(".fade-in-up")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const categories = [
    { id: "all", label: "All Posts" },
    { id: "productivity", label: "Productivity" },
    { id: "workspace", label: "Workspace" },
    { id: "community", label: "Community" },
    { id: "trends", label: "Trends" },
  ]

  const featuredPosts = [
    {
      id: 1,
      title: "The Future of Remote Work: Hybrid Workspaces Leading the Way",
      excerpt:
        "Discover how hybrid workspaces are revolutionizing the way we think about work-life balance and productivity in the post-pandemic world.",
      image: "/modern-hybrid-workspace-future-office-design.jpg",
      category: "trends",
      author: "Sarah Johnson",
      date: "2024-01-15",
      readTime: "8 min read",
      views: "2.4k",
    },
    {
      id: 2,
      title: "10 Productivity Hacks for Co-working Spaces",
      excerpt:
        "Maximize your efficiency with these proven strategies designed specifically for shared work environments.",
      image: "/productivity-tips-coworking-space-organization.jpg",
      category: "productivity",
      author: "Mike Chen",
      date: "2024-01-12",
      readTime: "5 min read",
      views: "1.8k",
    },
    {
      id: 3,
      title: "Building Community in Co-working Spaces",
      excerpt:
        "Learn how to foster meaningful connections and build lasting professional relationships in shared workspaces.",
      image: "/coworking-community-networking-professional-relati.jpg",
      category: "community",
      author: "Emily Rodriguez",
      date: "2024-01-10",
      readTime: "6 min read",
      views: "3.1k",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPosts.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const blogPosts = [
    {
      id: 4,
      title: "Designing the Perfect Workspace for Creativity",
      excerpt:
        "Explore the elements that make a workspace conducive to creative thinking and innovative problem-solving.",
      image: "/creative-workspace-design-inspiration-innovation.jpg",
      category: "workspace",
      author: "David Kim",
      date: "2024-01-08",
      readTime: "7 min read",
      views: "1.5k",
    },
    {
      id: 5,
      title: "The Psychology of Productive Environments",
      excerpt: "Understanding how physical spaces affect our mental state and productivity levels.",
      image: "/psychology-productive-office-environment-mental-he.jpg",
      category: "productivity",
      author: "Dr. Lisa Park",
      date: "2024-01-05",
      readTime: "9 min read",
      views: "2.2k",
    },
    {
      id: 6,
      title: "Sustainable Workspaces: Green Design Trends",
      excerpt: "How eco-friendly design principles are shaping the future of co-working spaces.",
      image: "/Green Design Trends.jpg",
      category: "trends",
      author: "Alex Thompson",
      date: "2024-01-03",
      readTime: "6 min read",
      views: "1.9k",
    },
    {
      id: 7,
      title: "Networking Events That Actually Work",
      excerpt:
        "Tips for organizing and participating in networking events that create genuine professional connections.",
      image: "/Networking Events That Actually Work.jpg",
      category: "community",
      author: "Rachel Green",
      date: "2024-01-01",
      readTime: "4 min read",
      views: "1.3k",
    },
  ]

  const filteredPosts =
    selectedCategory === "all" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* WorkSpace Blog Section with Background Video */}
      <section className="relative pt-24 pb-16 flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-70 blur-[2px]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/grady.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
              WorkSpace <span className="text-yellow-400">Blog</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed text-pretty">
              Insights, tips, and trends from the world of co-working and modern workplace culture.
            </p>
          </div>
        </div>
      </section>


      <section className="py-16 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto fade-in-up">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {featuredPosts.map((post, index) => (
                    <div key={post.id} className="w-full flex-shrink-0">
                      <Card className="overflow-hidden group border-0 shadow-2xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                          <div className="relative overflow-hidden">
                            <img
                              src={post.image || "/placeholder.svg"}
                              alt={post.title}
                              className="w-full h-64 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                              style={{
                                transform: `translateY(${currentSlide === index ? 0 : 20}px)`,
                                transition: "transform 0.7s ease-in-out",
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-secondary text-secondary-foreground font-semibold">Featured</Badge>
                            </div>
                          </div>
                          <CardContent className="p-8 lg:p-12 flex flex-col justify-center bg-gradient-to-br from-white to-gray-50">
                            <Badge variant="outline" className="w-fit mb-4 capitalize">
                              {post.category}
                            </Badge>
                            <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-4 text-balance">
                              {post.title}
                            </h2>
                            <p className="text-muted-foreground text-lg mb-6 leading-relaxed text-pretty">
                              {post.excerpt}
                            </p>

                            <div className="flex items-center text-sm text-muted-foreground mb-6 space-x-4">
                              <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                                <User className="w-4 h-4 mr-1" />
                                {post.author}
                              </div>
                              <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                                <Calendar className="w-4 h-4 mr-1" />
                                {new Date(post.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center bg-secondary/10 px-3 py-1 rounded-full">
                                <Clock className="w-4 h-4 mr-1 text-secondary" />
                                <span className="font-medium text-secondary">{post.readTime}</span>
                              </div>
                              <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                                <Eye className="w-4 h-4 mr-1" />
                                {post.views}
                              </div>
                            </div>

                            <Button className="w-fit bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary group shadow-lg">
                              Read Full Article
                              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                            </Button>
                          </CardContent>
                        </div>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Controls */}
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + featuredPosts.length) % featuredPosts.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-3 hover:bg-white transition-colors shadow-lg"
              >
                <ChevronLeft className="w-6 h-6 text-gray-800" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % featuredPosts.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-3 hover:bg-white transition-colors shadow-lg"
              >
                <ChevronRight className="w-6 h-6 text-gray-800" />
              </button>

              {/* Slider Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {featuredPosts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      currentSlide === index ? "bg-secondary" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 fade-in-up">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "hover:bg-primary/10"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <Card
                key={post.id}
                className="overflow-hidden hover-lift fade-in-up group hover:shadow-xl transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="capitalize">
                      {post.category}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-secondary" />
                      <span className="text-xs font-medium text-secondary">{post.readTime}</span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-3 text-balance leading-tight group-hover:text-secondary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed text-pretty">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        {post.views}
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full group bg-transparent hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 relative overflow-hidden flex items-center justify-center">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-70 blur-[2px]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/grady.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Gradient Overlay for Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10, 35, 66, 0.9) 0%, rgba(26, 54, 93, 0.85) 25%, rgba(45, 74, 107, 0.8) 50%, rgba(10, 35, 66, 0.9) 100%)",
          }}
        ></div>

        {/* Floating Gradient Circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full blur-3xl animate-float-reverse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white text-balance">
              Stay Updated with <span className="text-secondary">Latest Insights</span>
            </h2>
            <p className="text-xl text-white/90 leading-relaxed text-pretty">
              Subscribe to our newsletter and never miss the latest trends, tips, and insights from the world of co-working.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder:text-white/70 focus:ring-2 focus:ring-secondary focus:border-transparent backdrop-blur-md transition-all duration-300"
            />
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 py-3 rounded-lg hover-lift"
            >
            Subscribe
            </Button>
            </div>
          </div>
        </div>
      </section>


      <Footer />
    </div>
  )
}
