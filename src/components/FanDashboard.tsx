import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Music, Heart, TrendingUp, Clock, DollarSign, Eye } from "lucide-react";

const FanDashboard = () => {
  // Mock data for demonstration
  const myBids = [
    {
      id: 1,
      title: "Midnight Dreams",
      artist: "Luna Wave",
      currentBid: "0.5 ETH",
      myBid: "0.3 ETH",
      timeLeft: "2h 45m",
      status: "outbid",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "Electric Soul",
      artist: "Neon Beats",
      currentBid: "1.2 ETH",
      myBid: "1.2 ETH",
      timeLeft: "1d 12h",
      status: "leading",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Ocean Waves",
      artist: "Deep Blue",
      currentBid: "0.8 ETH",
      myBid: "0.7 ETH",
      timeLeft: "Ended",
      status: "lost",
      image: "/placeholder.svg"
    }
  ];

  const ownedNFTs = [
    {
      id: 1,
      title: "Summer Vibes",
      artist: "Sunny Days",
      purchasePrice: "2.1 ETH",
      currentValue: "3.5 ETH",
      purchaseDate: "2024-01-15",
      image: "/placeholder.svg"
    }
  ];

  const trendingNFTs = [
    {
      id: 1,
      title: "Cosmic Journey",
      artist: "Star Maker",
      currentBid: "2.5 ETH",
      timeLeft: "3h 20m",
      bids: 12,
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "Urban Legends",
      artist: "City Sounds",
      currentBid: "1.8 ETH",
      timeLeft: "5h 45m",
      bids: 8,
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Digital Dreams",
      artist: "Cyber Wave",
      currentBid: "3.2 ETH",
      timeLeft: "1d 8h",
      bids: 15,
      image: "/placeholder.svg"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "leading": return "bg-primary text-primary-foreground";
      case "outbid": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "lost": return "bg-destructive/20 text-destructive border-destructive/30";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "leading": return "Winning";
      case "outbid": return "Outbid";
      case "lost": return "Lost";
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Fan Dashboard</h1>
          <p className="text-foreground/70">Discover, bid on, and collect exclusive music NFTs</p>
        </motion.div>

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-card">
            <TabsTrigger value="browse" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Browse NFTs
            </TabsTrigger>
            <TabsTrigger value="bids" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              My Bids
            </TabsTrigger>
            <TabsTrigger value="collection" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              My Collection
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Activity
            </TabsTrigger>
          </TabsList>

          {/* Browse NFTs */}
          <TabsContent value="browse" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">Trending Auctions</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trendingNFTs.map((nft, index) => (
                  <motion.div
                    key={nft.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <Card className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow">
                      <CardHeader className="pb-3">
                        <div className="aspect-square bg-gradient-card rounded-lg mb-3 flex items-center justify-center">
                          <Music className="w-12 h-12 text-primary animate-float" />
                        </div>
                        <CardTitle className="text-lg text-foreground">{nft.title}</CardTitle>
                        <CardDescription className="text-foreground/70">by {nft.artist}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-foreground/70">Current Bid</span>
                          <span className="font-semibold text-primary">{nft.currentBid}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-foreground/70">Time Left</span>
                          <span className="text-sm font-medium text-foreground">{nft.timeLeft}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-foreground/70">Bids</span>
                          <Badge variant="secondary">{nft.bids}</Badge>
                        </div>
                        <Button className="w-full" variant="hero">
                          Place Bid
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* My Bids */}
          <TabsContent value="bids" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">My Active Bids</h2>
              <div className="grid gap-4">
                {myBids.map((bid, index) => (
                  <motion.div
                    key={bid.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                  >
                    <Card className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gradient-card rounded-lg flex items-center justify-center">
                              <Music className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{bid.title}</h3>
                              <p className="text-foreground/70">by {bid.artist}</p>
                            </div>
                          </div>
                          <div className="text-right space-y-2">
                            <Badge className={getStatusColor(bid.status)}>
                              {getStatusText(bid.status)}
                            </Badge>
                            <div className="text-sm text-foreground/70">
                              My Bid: <span className="font-semibold text-primary">{bid.myBid}</span>
                            </div>
                            <div className="text-sm text-foreground/70">
                              Current: <span className="font-semibold">{bid.currentBid}</span>
                            </div>
                            <div className="text-sm text-foreground/70">
                              Time Left: <span className="font-semibold">{bid.timeLeft}</span>
                            </div>
                          </div>
                          <div className="ml-6">
                            {bid.status === "outbid" && (
                              <Button size="sm" variant="hero">
                                Increase Bid
                              </Button>
                            )}
                            {bid.status === "leading" && (
                              <Button size="sm" variant="outline" disabled>
                                Leading
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* My Collection */}
          <TabsContent value="collection" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">My NFT Collection</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedNFTs.map((nft, index) => (
                  <motion.div
                    key={nft.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <Card className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow">
                      <CardHeader className="pb-3">
                        <div className="aspect-square bg-gradient-card rounded-lg mb-3 flex items-center justify-center">
                          <Music className="w-12 h-12 text-primary animate-float" />
                        </div>
                        <CardTitle className="text-lg text-foreground">{nft.title}</CardTitle>
                        <CardDescription className="text-foreground/70">by {nft.artist}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-foreground/70">Purchase Price</span>
                          <span className="font-semibold text-foreground">{nft.purchasePrice}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-foreground/70">Current Value</span>
                          <span className="font-semibold text-primary">{nft.currentValue}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-foreground/70">Owned Since</span>
                          <span className="text-sm font-medium text-foreground">{nft.purchaseDate}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button className="flex-1" variant="outline">
                            Transfer
                          </Button>
                          <Button className="flex-1" variant="hero">
                            List for Sale
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Activity */}
          <TabsContent value="activity" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-2xl font-semibold text-foreground mb-4">Recent Activity</h2>
              <Card className="bg-card border-border/50">
                <CardContent className="p-6">
                  <div className="text-center text-foreground/70 py-12">
                    <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <p className="text-lg">No recent activity</p>
                    <p className="text-sm">Your bidding and collection activity will appear here</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default FanDashboard;