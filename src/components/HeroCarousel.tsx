import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface HeroCarouselProps {
  onGetStarted: () => void;
}

const HeroCarousel = ({ onGetStarted }: HeroCarouselProps) => {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  // Get window dimensions safely
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    // Set initial dimensions
    updateDimensions();

    // Listen for resize events
    window.addEventListener('resize', updateDimensions);
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const slides = [
    {
      image: "/assets/carousel-1.jpg",
      title: "Mint Your Music as NFTs",
      description: "Transform your creative works into unique digital assets on the blockchain",
      action: "Start Minting"
    },
    {
      image: "/assets/carousel-2.jpg",
      title: "Bid on Exclusive Music",
      description: "Own one-of-a-kind tracks from your favorite artists through our auction system",
      action: "Explore Auctions"
    },
    {
      image: "/assets/carousel-3.jpg",
      title: "Connect Your Wallet",
      description: "Secure blockchain transactions for artists and music enthusiasts",
      action: "Connect Wallet"
    }
  ];

  return (
    <div className="relative w-full h-full">
      <Carousel className="w-full h-full" opts={{ loop: true, duration: 30 }}>
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div 
                className="relative w-full h-screen flex items-center justify-center overflow-hidden"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
                
                <motion.div 
                  className="relative z-10 text-center px-4 max-w-4xl mx-auto"
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                >
                  <motion.h1 
                    className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent animate-glow"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                  >
                    {slide.title}
                  </motion.h1>
                  
                  <motion.p 
                    className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  >
                    {slide.description}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                  >
                    <Button 
                      variant="hero" 
                      size="lg" 
                      className="text-lg px-8 py-6 animate-float"
                      onClick={onGetStarted}
                    >
                      {slide.action}
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Enhanced floating particles - Fixed SSR issue */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(15)].map((_, i) => {
                    // Generate random positions as percentages instead of pixel values
                    const randomX = Math.random() * 100;
                    const randomY = Math.random() * 100;
                    const randomDelay = Math.random() * 3;
                    const randomDuration = 4 + Math.random() * 3;
                    
                    return (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 bg-primary/40 rounded-full animate-glow"
                        style={{
                          left: `${randomX}%`,
                          top: `${randomY}%`
                        }}
                        animate={{
                          y: [-20, -170, -20],
                          x: [-25, 25, -25],
                          opacity: [0, 1, 0],
                          scale: [0.5, 1.5, 0.5],
                        }}
                        transition={{
                          duration: randomDuration,
                          repeat: Infinity,
                          delay: randomDelay,
                          ease: "easeInOut"
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 bg-background/20 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground" />
        <CarouselNext className="right-4 bg-background/20 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground" />
      </Carousel>
    </div>
  );
};

export default HeroCarousel;