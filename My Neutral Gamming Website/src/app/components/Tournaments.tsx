import { Trophy, Calendar, Users, DollarSign, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";

export function Tournaments() {
  const tournaments = [
    {
      id: 1,
      title: "World Championship 2026",
      game: "League of Legends",
      status: "Live",
      date: "Jan 15-20, 2026",
      prize: "$2,000,000",
      teams: 32,
      image: "https://images.unsplash.com/photo-1759701546851-1d903ac1a2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtaW5nJTIwdG91cm5hbWVudHxlbnwxfHx8fDE3Njc2NzQxNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      statusColor: "bg-red-500",
    },
    {
      id: 2,
      title: "CS:GO Major Finals",
      game: "Counter-Strike",
      status: "Upcoming",
      date: "Feb 5-10, 2026",
      prize: "$1,500,000",
      teams: 24,
      image: "https://images.unsplash.com/photo-1553492206-f609eddc33dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwYXJlbmElMjBzdGFkaXVtfGVufDF8fHx8MTc2NzY5ODAyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      statusColor: "bg-green-500",
    },
    {
      id: 3,
      title: "Valorant Champions Tour",
      game: "Valorant",
      status: "Upcoming",
      date: "Mar 1-8, 2026",
      prize: "$1,000,000",
      teams: 16,
      image: "https://images.unsplash.com/photo-1704871132546-d1d3b845ae65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMHJnYnxlbnwxfHx8fDE3Njc3MjI1NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      statusColor: "bg-green-500",
    },
  ];

  return (
    <section id="tournaments" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4">
            <Trophy className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 text-sm font-semibold">Featured Tournaments</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Top-Tier Competitions
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Follow the biggest esports tournaments from around the world
          </p>
        </motion.div>

        {/* Tournaments Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {tournaments.map((tournament, index) => (
            <motion.div
              key={tournament.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-zinc-900 border-zinc-800 hover:border-purple-500/50 transition-all overflow-hidden group cursor-pointer">
                {/* Tournament Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={tournament.image}
                    alt={tournament.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent"></div>
                  <Badge className={`absolute top-4 left-4 ${tournament.statusColor} text-white border-0`}>
                    {tournament.status}
                  </Badge>
                </div>

                <CardHeader>
                  <CardTitle className="text-white text-xl">{tournament.title}</CardTitle>
                  <CardDescription className="text-purple-400">{tournament.game}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{tournament.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Prize Pool: {tournament.prize}</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{tournament.teams} Teams</span>
                    </div>
                  </div>

                  <Button 
                    variant="ghost" 
                    className="w-full mt-4 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                  >
                    View Details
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
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
          >
            View All Tournaments
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
