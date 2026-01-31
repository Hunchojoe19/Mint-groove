import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wallet, Shield, Zap } from "lucide-react";

interface WalletConnectionProps {
  userType: 'artist' | 'fan';
  onConnect: () => void;
}

const WalletConnection = ({ userType, onConnect }: WalletConnectionProps) => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full"
      >
        <Card className="p-8 bg-gradient-card border-border shadow-card">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-primary/20 rounded-full flex items-center justify-center">
              <Wallet className="w-10 h-10 text-primary" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4 text-foreground">
              Connect Your Wallet
            </h2>
            
            <p className="text-foreground/70 mb-8">
              {userType === 'artist' 
                ? "Connect your wallet to start minting and selling your music"
                : "Connect your wallet to start bidding on exclusive music NFTs"
              }
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-4 mb-8"
          >
            <div className="flex items-center space-x-3 text-sm text-foreground/70">
              <Shield className="w-4 h-4 text-primary" />
              <span>Secure blockchain authentication</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-foreground/70">
              <Zap className="w-4 h-4 text-primary" />
              <span>Lightning-fast transactions</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Button 
              variant="hero" 
              size="lg" 
              className="w-full"
              onClick={onConnect}
            >
              <Wallet className="mr-2 h-4 w-4" />
              Connect Wallet
            </Button>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
};

export default WalletConnection;