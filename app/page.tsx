"use client"

import { useState } from "react"
import {
  Star,
  ThumbsUp,
  User,
  Heart,
  ShoppingCart,
  Search,
  Menu,
  X,
  Truck,
  RotateCcw,
  Lock,
  Grid3x3,
  List,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface Review {
  id: string
  author: string
  verified: boolean
  rating: number
  title: string
  content: string
  helpful: number
  date: string
}

const reviews: Review[] = [
  {
    id: "1",
    author: "Amit S.",
    verified: true,
    rating: 5,
    title: "Perfect fit and premium quality!",
    content:
      "These trousers are exactly what I was looking for. The fit is perfect, the fabric feels premium, and they look great with my formal shirts. Highly recommend!",
    helpful: 24,
    date: "1 month ago",
  },
  {
    id: "2",
    author: "Vikram P.",
    verified: true,
    rating: 5,
    title: "Exceptional craftsmanship",
    content:
      "Outstanding quality and attention to detail. The stitching is impeccable and the material is durable. Worth every penny!",
    helpful: 18,
    date: "2 weeks ago",
  },
  {
    id: "3",
    author: "Rahul M.",
    verified: true,
    rating: 4,
    title: "Great value for money",
    content:
      "Good quality trousers at a reasonable price. The color is slightly different from the pictures but still looks elegant. Comfortable for long office hours.",
    helpful: 15,
    date: "3 weeks ago",
  },
]

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`${
            i < rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"
          } ${size === "md" ? "w-5 h-5" : "w-4 h-4"}`}
        />
      ))}
    </div>
  )
}

// Header Component
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-white">
      {/* Top banner */}
      <div className="bg-primary text-primary-foreground py-3 px-4 text-center text-sm font-medium">
        Free Shipping on Orders Above ₹999 • Use Code: FIRST15
      </div>

      {/* Main nav */}
      <nav className="px-4 md:px-8 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary min-w-fit">DMD.</div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
            New Arrivals
          </a>
          <a href="#" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
            Trousers
          </a>
          <a href="#" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
            Shirts
          </a>
          <a href="#" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
            Accessories
          </a>
          <a href="#" className="text-amber-600 hover:text-amber-700 transition-colors text-sm font-medium">
            Sale
          </a>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4 ml-auto">
          <button className="hidden sm:block text-foreground hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-foreground hover:text-primary transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="relative text-foreground hover:text-primary transition-colors">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              2
            </span>
          </button>
          <button className="hidden sm:block text-foreground hover:text-primary transition-colors text-sm font-medium">
            Sign In
          </button>
          <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 p-4 space-y-3">
          <a href="#" className="block text-foreground hover:text-primary transition-colors text-sm font-medium">
            New Arrivals
          </a>
          <a href="#" className="block text-foreground hover:text-primary transition-colors text-sm font-medium">
            Trousers
          </a>
          <a href="#" className="block text-foreground hover:text-primary transition-colors text-sm font-medium">
            Shirts
          </a>
          <a href="#" className="block text-foreground hover:text-primary transition-colors text-sm font-medium">
            Accessories
          </a>
          <a href="#" className="block text-amber-600 hover:text-amber-700 transition-colors text-sm font-medium">
            Sale
          </a>
        </div>
      )}
    </header>
  )
}

// Product Gallery Component
function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(0)
  const images = ["/formal-trousers-men.jpg", "/blue-formal-trousers.jpg", "/premium-trousers-texture.jpg"]

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="aspect-video md:aspect-square bg-gray-100 rounded-lg border border-gray-200 overflow-hidden">
        <img src={images[selectedImage] || "/placeholder.svg"} alt="Product" className="w-full h-full object-cover" />
      </div>

      {/* Thumbnail images */}
      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedImage(i)}
            className={`aspect-square rounded-lg border-2 overflow-hidden transition-all ${
              selectedImage === i ? "border-primary" : "border-gray-200"
            }`}
          >
            <img src={img || "/placeholder.svg"} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

// Product Details Component
function ProductDetails() {
  const [selectedColor, setSelectedColor] = useState("charcoal")
  const [selectedSize, setSelectedSize] = useState("32")
  const [quantity, setQuantity] = useState(1)

  const colors = [
    { name: "Charcoal", value: "charcoal", bg: "bg-gray-400" },
    { name: "Navy", value: "navy", bg: "bg-blue-900" },
    { name: "Black", value: "black", bg: "bg-black" },
    { name: "Gold", value: "gold", bg: "bg-yellow-600" },
  ]

  const sizes = ["28", "30", "32", "34", "36", "38", "40"]

  return (
    <div className="space-y-6">
      {/* Title and Rating */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Premium Slim Fit Formal Trousers</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1">
                <StarRating rating={5} size="md" />
              </div>
              <span className="text-sm text-muted-foreground">4.6 (847 reviews)</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-primary/10 text-primary">500+ Units Sold</Badge>
            <Badge className="bg-amber-100 text-amber-900">Bestseller</Badge>
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3">
        <span className="text-4xl font-bold text-foreground">₹1599</span>
        <span className="text-xl line-through text-muted-foreground">₹2499</span>
        <Badge className="bg-amber-100 text-amber-900">36% OFF</Badge>
      </div>

      {/* Description */}
      <p className="text-base text-muted-foreground leading-relaxed">
        Elevate your formal wardrobe with our signature slim-fit trousers. Crafted from premium cotton blend with subtle
        stretch for all-day comfort, these trousers feature a modern silhouette perfect for the office or special
        occasions.
      </p>

      {/* Color Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="font-semibold text-foreground">Color</label>
          <span className="text-sm text-muted-foreground capitalize">{selectedColor}</span>
        </div>
        <div className="flex gap-3">
          {colors.map((color) => (
            <button
              key={color.value}
              onClick={() => setSelectedColor(color.value)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                selectedColor === color.value ? "border-primary scale-110" : "border-gray-300"
              } ${color.bg}`}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="font-semibold text-foreground">Size</label>
          <a href="#" className="text-sm text-primary hover:underline">
            Size Guide
          </a>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-2 px-3 rounded-lg border-2 font-medium transition-all text-sm ${
                selectedSize === size
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-white text-foreground border-gray-200 hover:border-primary"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="space-y-3">
        <label className="font-semibold text-foreground">Quantity</label>
        <div className="flex items-center gap-4 border border-gray-200 rounded-lg w-fit">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-2 text-foreground hover:bg-gray-100"
          >
            −
          </button>
          <span className="font-semibold text-foreground">{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-foreground hover:bg-gray-100">
            +
          </button>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex gap-3 pt-4">
        <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 text-base py-6">
          <ShoppingCart className="w-5 h-5 mr-2" />
          Add to Cart
        </Button>
        <Button variant="outline" className="px-6 py-6 border-primary/20 hover:bg-primary/5 bg-transparent">
          <Heart className="w-5 h-5" />
        </Button>
      </div>

      {/* Trust Signals */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="flex flex-col items-center gap-2 text-center">
          <Truck className="w-6 h-6 text-primary" />
          <p className="text-xs font-medium text-foreground">Free Shipping</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <RotateCcw className="w-6 h-6 text-primary" />
          <p className="text-xs font-medium text-foreground">Easy Returns</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <Lock className="w-6 h-6 text-primary" />
          <p className="text-xs font-medium text-foreground">Secure Payment</p>
        </div>
      </div>
    </div>
  )
}

// Reviews Section
function ReviewsSection() {
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")

  const filteredReviews = selectedRating === null ? reviews : reviews.filter((r) => r.rating === selectedRating)

  function ReviewCard({ review }: { review: Review }) {
    const [helpful, setHelpful] = useState(review.helpful)
    const [isHelpful, setIsHelpful] = useState(false)

    const handleHelpful = () => {
      if (!isHelpful) {
        setHelpful(helpful + 1)
        setIsHelpful(true)
      }
    }

    return (
      <Card className="border-primary/15 bg-white hover:shadow-md transition-shadow">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{review.author}</h3>
                  {review.verified && <Badge className="bg-primary/10 text-primary text-xs">Verified</Badge>}
                </div>
                <p className="text-xs text-muted-foreground">{review.date}</p>
              </div>
            </div>
            <StarRating rating={review.rating} />
          </div>
          <h4 className="font-semibold text-foreground mb-2">{review.title}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
        </div>
        <div className="px-6 py-4 flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={`text-xs ${isHelpful ? "text-primary" : "text-muted-foreground"}`}
            onClick={handleHelpful}
            disabled={isHelpful}
          >
            <ThumbsUp className="w-4 h-4 mr-2" />
            Helpful ({helpful})
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <div className="border-t border-gray-200 pt-12 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Customer Reviews</h2>
          <p className="text-muted-foreground mt-2">See what our customers are saying</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Write a Review</Button>
      </div>

      {/* Rating Summary */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center justify-center md:border-r md:border-primary/10 md:pr-8">
              <div className="text-6xl font-bold text-foreground">4.6</div>
              <StarRating rating={5} size="md" />
              <p className="text-sm text-muted-foreground mt-3">Based on 847 reviews</p>
            </div>
            <div className="md:col-span-2 space-y-3">
              {[
                { stars: 5, percentage: 72 },
                { stars: 4, percentage: 18 },
                { stars: 3, percentage: 7 },
                { stars: 2, percentage: 2 },
                { stars: 1, percentage: 1 },
              ].map((item) => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 min-w-fit">
                    <span className="text-sm font-medium">{item.stars}</span>
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </div>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary/80 rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground min-w-fit">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Filter Tabs and View Toggle */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Tabs
          value={selectedRating?.toString() || "all"}
          onValueChange={(val) => setSelectedRating(val === "all" ? null : Number.parseInt(val))}
        >
          <TabsList className="bg-gray-100 p-1 rounded-lg">
            <TabsTrigger value="all" className="text-xs md:text-sm">
              All
            </TabsTrigger>
            {[5, 4, 3, 2, 1].map((rating) => (
              <TabsTrigger key={rating} value={rating.toString()} className="text-xs md:text-sm">
                {rating}★
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="flex gap-2 border border-gray-200 rounded-lg p-1 bg-gray-50">
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded transition-all ${
              viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
            title="List View"
          >
            <List className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded transition-all ${
              viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
            title="Grid View"
          >
            <Grid3x3 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Reviews Container - Changes layout based on view mode */}
      <div className={`${viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-4"}`}>
        {filteredReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center pt-4">
        <Button variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
          Load More Reviews
        </Button>
      </div>
    </div>
  )
}

// Product Info Accordion
function ProductInfo() {
  return (
    <div className="border-t border-gray-200 py-8 space-y-4">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="shipping" className="border-b border-gray-200">
          <AccordionTrigger className="text-lg font-semibold text-foreground hover:text-primary">
            <Truck className="w-5 h-5 mr-3" />
            Shipping Information
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pt-4">
            We offer free shipping on all orders above ₹999. Standard delivery takes 3-5 business days. Express delivery
            available for ₹99.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns" className="border-b border-gray-200">
          <AccordionTrigger className="text-lg font-semibold text-foreground hover:text-primary">
            <RotateCcw className="w-5 h-5 mr-3" />
            Returns & Exchange
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pt-4">
            Easy 30-day return policy. If the product doesn't fit or doesn't meet your expectations, return or exchange
            it hassle-free.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="description" className="border-b border-gray-200">
          <AccordionTrigger className="text-lg font-semibold text-foreground hover:text-primary">
            Full Description
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pt-4">
            These premium slim-fit formal trousers are designed for the modern professional. Featuring a comfortable
            cotton-blend fabric with just the right amount of stretch, they offer a perfect balance of style and comfort
            for all-day wear.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 border-t border-primary/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-2xl font-bold">DMD.</h3>
            <p className="text-primary-foreground/80 text-sm">
              Crafting premium menswear with attention to detail since 2015. Every piece tells a story of quality,
              comfort, and timeless elegance.
            </p>
            <Button className="bg-amber-500 text-foreground hover:bg-amber-600 w-fit">Shop Collection</Button>
          </div>

          {/* Shop */}
          <div className="space-y-3">
            <h4 className="font-semibold">Shop</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Trousers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Shirts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Accessories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Sale
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h4 className="font-semibold">Support</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-primary-foreground/20 pt-8 pb-8">
          <h4 className="font-semibold mb-4">Stay in Style</h4>
          <p className="text-sm text-primary-foreground/80 mb-4">Subscribe for exclusive offers and new arrivals.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50 border border-primary-foreground/20"
            />
            <Button className="bg-amber-500 text-foreground hover:bg-amber-600">Subscribe</Button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/80">
          <p>© 2025 DMD Clothing. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Terms & Conditions
            </a>
            <span className="flex gap-2">
              <span>We accept:</span>
              <span>Visa</span>
              <span>Mastercard</span>
              <span>UPI</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main Page
export default function ProductPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <ProductGallery />
          <ProductDetails />
        </div>
      </section>

      {/* Product Info */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <ProductInfo />
      </section>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <ReviewsSection />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
