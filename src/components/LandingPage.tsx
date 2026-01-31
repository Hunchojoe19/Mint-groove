import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Music, Palette, Zap, Shield, TrendingUp, Users } from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import VideoSection from "@/components/VideoSection";

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  const features = [
    {
      icon: Music,
      title: "Mint Your Music",
      description: "Transform your tracks into unique NFTs on the blockchain"
    },
    {
      icon: Palette,
      title: "Exclusive Ownership",
      description: "Fans can own one-of-a-kind pieces from their favorite artists"
    },
    {
      icon: Zap,
      title: "Lightning Auctions",
      description: "Real-time bidding system for maximum excitement"
    },
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Blockchain-powered security for all your transactions"
    },
    {
      icon: TrendingUp,
      title: "Artist Revenue",
      description: "New revenue streams for independent musicians"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Connect artists and fans in revolutionary ways"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Glass Header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10 shadow-lg"
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Enhanced Logo */}
          <motion.div 
            className="flex items-center space-x-3 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            {/* Musical Note Icon */}
            <motion.div 
              className="relative w-12 h-12 bg-gradient-to-br from-emerald-300 via-green-500 to-teal-500 rounded-xl flex items-center justify-center"
              whileHover={{ rotate: 10 }}
              transition={{ duration: 0.3 }}
            >
              <Music className="w-6 h-6 text-white" />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-300 via-green-500 to-teal-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300 -z-10" />
            </motion.div>
            
            {/* Logo Text */}
            <div className="flex flex-col">
              <motion.h1 
                className="text-2xl md:text-3xl font-black bg-gradient-to-r from-emerald-300 via-green-500 to-teal-500 bg-clip-text text-transparent"
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  letterSpacing: '-0.02em',
                  textShadow: '0 0 30px rgba(168, 85, 247, 0.4)'
                }}
              >
                Melody
                <span className="text-transparent bg-gradient-to-r from-emerald-300 via-green-500 to-teal-500 bg-clip-text ml-1">
                  Mint
                </span>
              </motion.h1>
              <motion.div 
                className="h-0.5 w-full bg-gradient-to-r from-emerald-300 via-green-500 to-teal-500rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 1 }}
              />
            </div>
          </motion.div>

          {/* Navigation & CTA */}
          <motion.div 
            className="flex items-center space-x-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-foreground/70 hover:text-foreground hover:text-emerald-400 transition-colors duration-300 font-medium">
                Features
              </a>
              <a href="#video" className="text-foreground/70 hover:text-foreground hover:text-emerald-400 transition-colors duration-300 font-medium">
                Demo
              </a>
              <a href="#about" className="text-foreground/70 hover:text-foreground hover:text-emerald-400 transition-colors duration-300 font-medium">
                About
              </a>
            </nav>
            
            <Button 
              variant="outline" 
              size="sm"
              className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 border-emerald-500/30 hover:border-emerald-400 hover:bg-gradient-to-r hover:from-emerald-500/20 hover:to-green-500/20 text-emerald-100 transition-all duration-300"
              onClick={onGetStarted}
            >
              Get Started
            </Button>
          </motion.div>
        </div>
      </motion.header>

      {/* Hero Carousel Section - Added padding top for sticky header */}
      <section className="relative min-h-screen pt-20">
        <HeroCarousel onGetStarted={onGetStarted} />
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-card relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Why Choose Melody Mint?
            </motion.h2>
            <motion.p 
              className="text-xl text-foreground/70 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Experience the future of music ownership with cutting-edge blockchain technology
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group p-6 bg-background/50 backdrop-blur-sm rounded-lg border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-glow relative overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <motion.div 
                  className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:animate-bounce-in"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="w-6 h-6 text-primary group-hover:animate-glow" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-foreground/70 group-hover:text-foreground/90 transition-colors duration-300">
                  {feature.description}
                </p>
                
                {/* Animated background effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                  initial={false}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Background animated elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 bg-primary/5 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </section>

      {/* Video Section */}
      <section id="video">
        <VideoSection />
      </section>

      {/* Enhanced CTA Section */}
      <section id="about" className="py-20 px-4 bg-gradient-hero relative overflow-hidden">
        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Ready to Join the Revolution?
          </motion.h2>
          <motion.p 
            className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Whether you're an artist looking to monetize your music or a fan wanting to own exclusive tracks, 
            Melody Mint is your gateway to the future.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8 py-6 animate-float"
              onClick={onGetStarted}
            >
              Start Your Journey
            </Button>
          </motion.div>
        </motion.div>

        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-primary/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -60, -20],
                opacity: [0, 1, 0],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;