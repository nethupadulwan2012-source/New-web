import { Newspaper, Clock, ArrowRight, Flame } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { motion } from "motion/react";

export function News() {
  const newsArticles = [
    {
      id: 1,
      title: "Team Dragons Claim World Championship Victory",
      excerpt: "In an intense best-of-five series, Team Dragons emerged victorious against their rivals, securing the championship title and $2M prize.",
      category: "Tournament",
      image: "https://images.unsplash.com/photo-1759701546851-1d903ac1a2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtaW5nJTIwdG91cm5hbWVudHxlbnwxfHx8fDE3Njc2NzQxNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "2 hours ago",
      trending: true,
    },
    {
      id: 2,
      title: "New Valorant Agent Revealed at Championship",
      excerpt: "Riot Games surprises fans with the announcement of a new agent during the Valorant Champions Tour finals.",
      category: "Game Update",
      image: "https://images.unsplash.com/photo-1704871132546-d1d3b845ae65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMHJnYnxlbnwxfHx8fDE3Njc3MjI1NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "5 hours ago",
      trending: false,
    },
    {
      id: 3,
      title: "Phoenix Breaks Kill Record in Historic Match",
      excerpt: "Mid-laner Phoenix sets new tournament record with incredible performance, reshaping the meta game strategies.",
      category: "Player News",
      image: "https://images.unsplash.com/photo-1738858078480-916cda8e6e3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBnYW1lcnxlbnwxfHx8fDE3Njc3NTM1MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "8 hours ago",
      trending: true,
    },
    {
      id: 4,
      title: "CS:GO Major Prize Pool Reaches $1.5 Million",
      excerpt: "The upcoming Counter-Strike Major announces record-breaking prize pool, attracting top teams from around the world.",
      category: "Tournament",
      image: "https://images.unsplash.com/photo-1553492206-f609eddc33dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwYXJlbmElMjBzdGFkaXVtfGVufDF8fHx8MTc2NzY5ODAyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "12 hours ago",
      trending: false,
    },
    {
      id: 5,
      title: "Eclipse Gaming Signs Rising Star Striker",
      excerpt: "Professional esports organization Eclipse Gaming announces the signing of talented AWPer Striker to their roster.",
      category: "Team News",
      image: "https://images.unsplash.com/photo-1758524944460-98b67346a1e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwbGF5ZXIlMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3Njc3NTM1MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "1 day ago",
      trending: false,
    },
    {
      id: 6,
      title: "Gaming Hardware Market Reaches New Heights",
      excerpt: "Latest report shows esports driving innovation in gaming peripherals with record-breaking sales across all categories.",
      category: "Industry",
      image: "https://images.unsplash.com/photo-1611138290962-2c550ffd4002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb250cm9sbGVyfGVufDF8fHx8MTc2Nzc0NjkwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "1 day ago",
      trending: false,
    },
  ];

  return (
    <section id="news" className="py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-4">
            <Newspaper className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-semibold">Latest Updates</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Gaming News & Analysis
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Stay updated with the latest esports news, player transfers, and industry insights
          </p>
        </motion.div>

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Card className="bg-zinc-950 border-zinc-800 overflow-hidden group cursor-pointer hover:border-purple-500/50 transition-all">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img
                  src={newsArticles[0].image}
                  alt={newsArticles[0].title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent md:opacity-100"></div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/30 flex items-center gap-1">
                    <Flame className="w-3 h-3" />
                    Trending
                  </Badge>
                  <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                    {newsArticles[0].category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-zinc-500">
                    <Clock className="w-4 h-4" />
                    {newsArticles[0].date}
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">{newsArticles[0].title}</h3>
                <p className="text-zinc-400 text-lg mb-6">{newsArticles[0].excerpt}</p>
                <Button variant="outline" className="w-fit border-zinc-700 text-white hover:bg-zinc-800">
                  Read Full Story
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {newsArticles.slice(1).map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-zinc-950 border-zinc-800 hover:border-purple-500/50 transition-all overflow-hidden group cursor-pointer h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>
                  {article.trending && (
                    <Badge className="absolute top-4 left-4 bg-red-500/20 text-red-400 border-red-500/30 flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      Trending
                    </Badge>
                  )}
                </div>

                <CardHeader className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="border-zinc-700 text-zinc-400 text-xs">
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-zinc-500">
                      <Clock className="w-3 h-3" />
                      {article.date}
                    </div>
                  </div>
                  <CardTitle className="text-white text-lg leading-snug">{article.title}</CardTitle>
                  <CardDescription className="text-zinc-400 line-clamp-2">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <Button 
                    variant="ghost" 
                    className="w-full text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
          >
            View All News
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
