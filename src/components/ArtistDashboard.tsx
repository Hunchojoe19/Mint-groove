import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Music, TrendingUp, Eye, Heart, DollarSign } from "lucide-react";
import { useState } from "react";

interface MusicNFT {
  id: string;
  title: string;
  artist: string;
  currentBid: number;
  timeLeft: string;
  image: string;
  isOwned: boolean;
}

const ArtistDashboard = () => {
  const [showMintModal, setShowMintModal] = useState(false);

  // Mock data for other artists' NFTs
  const otherArtistsNFTs: MusicNFT[] = [
    {
      id: "1",
      title: "Ethereal Dreams",
      artist: "Luna Waves",
      currentBid: 2.5,
      timeLeft: "2h 45m",
      image: "🎵",
      isOwned: false
    },
    {
      id: "2",
      title: "Digital Pulse",
      artist: "CyberBeat",
      currentBid: 1.8,
      timeLeft: "1d 12h",
      image: "🎶",
      isOwned: false
    },
    {
      id: "3",
      title: "Cosmic Harmony",
      artist: "StarSound",
      currentBid: 3.2,
      timeLeft: "5h 20m",
      image: "🎼",
      isOwned: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Artist Dashboard
          </h1>
          <p className="text-foreground/70">
            Manage your music NFTs and discover new opportunities
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Total Earnings</p>
                <p className="text-2xl font-bold text-foreground">12.5 ETH</p>
              </div>
              <DollarSign className="w-8 h-8 text-primary" />
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">NFTs Minted</p>
                <p className="text-2xl font-bold text-foreground">8</p>
              </div>
              <Music className="w-8 h-8 text-primary" />
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Total Views</p>
                <p className="text-2xl font-bold text-foreground">1.2K</p>
              </div>
              <Eye className="w-8 h-8 text-primary" />
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Favorites</p>
                <p className="text-2xl font-bold text-foreground">342</p>
              </div>
              <Heart className="w-8 h-8 text-primary" />
            </div>
          </Card>
        </motion.div>

        {/* Main Actions */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card className="p-8 bg-gradient-card border-border text-center">
            <Upload className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4 text-foreground">
              Ready to Mint Your Next Masterpiece?
            </h2>
            <p className="text-foreground/70 mb-6 max-w-md mx-auto">
              Upload your music and transform it into a unique NFT that fans can bid on and own forever
            </p>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => setShowMintModal(true)}
            >
              <Upload className="mr-2 h-4 w-4" />
              Mint New Music NFT
            </Button>
          </Card>
        </motion.div>

        {/* Other Artists' NFTs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              Discover Other Artists
            </h2>
            <Button variant="outline">
              View All
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {otherArtistsNFTs.map((nft, index) => (
              <motion.div
                key={nft.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
              >
                <Card className="overflow-hidden bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group cursor-pointer">
                  <div className="p-6">
                    <div className="text-6xl mb-4 text-center">
                      {nft.image}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                      {nft.title}
                    </h3>
                    <p className="text-foreground/70 mb-4">
                      by {nft.artist}
                    </p>
                    
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="text-sm text-foreground/70">Current Bid</p>
                        <p className="text-lg font-bold text-primary">
                          {nft.currentBid} ETH
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-foreground/70">Time Left</p>
                        <p className="text-sm font-semibold text-foreground">
                          {nft.timeLeft}
                        </p>
                      </div>
                    </div>
                    
                    <Button variant="glow" className="w-full">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Place Bid
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Simple Mint Modal */}
      {showMintModal && (
        <motion.div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowMintModal(false)}
        >
          <motion.div
            className="bg-gradient-card border border-border rounded-lg p-8 max-w-md w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Mint Your Music
            </h3>
            <p className="text-foreground/70 mb-6">
              This feature is coming soon! Upload your tracks and transform them into unique NFTs.
            </p>
            <div className="flex gap-4">
              <Button variant="hero" className="flex-1">
                Coming Soon
              </Button>
              <Button variant="outline" onClick={() => setShowMintModal(false)}>
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ArtistDashboard;
