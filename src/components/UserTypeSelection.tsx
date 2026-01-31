import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Music, Users } from "lucide-react";

interface UserTypeSelectionProps {
  onSelectUserType: (type: 'artist' | 'fan') => void;
}

const UserTypeSelection = ({ onSelectUserType }: UserTypeSelectionProps) => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <motion.h1 
          className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Choose Your Path
        </motion.h1>
        
        <motion.p 
          className="text-foreground/70 text-lg mb-12 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Join the future of music. Are you here to create or discover?
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Card className="p-8 bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer group hover:shadow-glow"
                  onClick={() => onSelectUserType('artist')}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/30 transition-colors duration-300">
                  <Music className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-foreground">I'm an Artist</h3>
                <p className="text-foreground/70 mb-6">Upload, mint, and monetize your music on the blockchain</p>
                <Button variant="hero" size="lg" className="w-full">
                  Start Creating
                </Button>
              </motion.div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Card className="p-8 bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer group hover:shadow-glow"
                  onClick={() => onSelectUserType('fan')}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/30 transition-colors duration-300">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-foreground">I'm a Fan</h3>
                <p className="text-foreground/70 mb-6">Discover and bid on exclusive music from your favorite artists</p>
                <Button variant="outline" size="lg" className="w-full">
                  Start Discovering
                </Button>
              </motion.div>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserTypeSelection;