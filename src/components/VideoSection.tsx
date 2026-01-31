import { motion } from "framer-motion";
import { Play, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const VideoSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-hero relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            See Melody Mint in Action
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Watch how artists mint their music and fans bid for exclusive ownership
          </p>
        </motion.div>

        <motion.div
          className="relative aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden bg-gradient-card border border-primary/20 shadow-glow"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Video placeholder - replace with actual video */}
          <div className="w-full h-full bg-background/50 backdrop-blur-sm flex items-center justify-center relative">
            <motion.div
              className="absolute inset-0 bg-gradient-primary opacity-10"
              animate={{
                background: [
                  "linear-gradient(45deg, hsl(120 60% 50% / 0.1), hsl(120 70% 60% / 0.1))",
                  "linear-gradient(225deg, hsl(120 70% 60% / 0.1), hsl(120 60% 50% / 0.1))",
                  "linear-gradient(45deg, hsl(120 60% 50% / 0.1), hsl(120 70% 60% / 0.1))"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            <motion.div
              className="relative z-10 text-center"
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/20 border-2 border-primary mb-6 cursor-pointer hover:bg-primary/30 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="w-8 h-8 text-primary ml-1" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Demo: Minting & Bidding Process
              </h3>
              <p className="text-foreground/70 mb-6 max-w-md mx-auto">
                A complete walkthrough of how Melody Mint revolutionizes music ownership
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="glow" size="lg">
                  <Play className="w-4 h-4 mr-2" />
                  Watch Demo
                </Button>
                <Button variant="outline" size="lg">
                  <Volume2 className="w-4 h-4 mr-2" />
                  Audio Preview
                </Button>
              </div>
            </motion.div>

            {/* Animated sound waves */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-primary rounded-full"
                  animate={{
                    height: [10, 30, 10],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mt-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {[
            { title: "Easy Minting", desc: "Upload and mint in minutes" },
            { title: "Live Auctions", desc: "Real-time bidding system" },
            { title: "Secure Ownership", desc: "Blockchain-verified transactions" }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="text-center p-6 bg-background/30 rounded-lg border border-border/50"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-lg font-semibold text-foreground mb-2">{item.title}</h4>
              <p className="text-foreground/70">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;