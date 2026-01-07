import { Star, TrendingUp, Trophy, Target } from "lucide-react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";

export function Players() {
  const players = [
    {
      id: 1,
      name: "Phoenix",
      realName: "Alex Chen",
      game: "League of Legends",
      role: "Mid Laner",
      team: "Team Dragons",
      rating: 98,
      wins: 245,
      tournaments: 32,
      image: "https://images.unsplash.com/photo-1738858078480-916cda8e6e3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBnYW1lcnxlbnwxfHx8fDE3Njc3NTM1MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 2,
      name: "Striker",
      realName: "Maria Santos",
      game: "CS:GO",
      role: "AWPer",
      team: "Eclipse Gaming",
      rating: 96,
      wins: 312,
      tournaments: 28,
      image: "https://images.unsplash.com/photo-1758524944460-98b67346a1e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwbGF5ZXIlMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3Njc3NTM1MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 3,
      name: "Shadow",
      realName: "James Wilson",
      game: "Valorant",
      role: "Controller",
      team: "Phantom Squad",
      rating: 94,
      wins: 189,
      tournaments: 25,
      image: "https://images.unsplash.com/photo-1738858078480-916cda8e6e3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBnYW1lcnxlbnwxfHx8fDE3Njc3NTM1MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 4,
      name: "Viper",
      realName: "Sarah Johnson",
      game: "Dota 2",
      role: "Carry",
      team: "Infinity Esports",
      rating: 97,
      wins: 278,
      tournaments: 30,
      image: "https://images.unsplash.com/photo-1758524944460-98b67346a1e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwbGF5ZXIlMjBjb21wZXRpdGlvbnxlbnwxfHx8fDE3Njc3NTM1MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section id="players" className="py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <Star className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-semibold">Pro Players</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Elite Players
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Meet the world's top esports athletes and their incredible achievements
          </p>
        </motion.div>

        {/* Players Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {players.map((player, index) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-zinc-950 border-zinc-800 hover:border-cyan-500/50 transition-all overflow-hidden group cursor-pointer">
                {/* Player Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={player.image}
                    alt={player.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent"></div>
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-3 py-1 rounded-full font-bold">
                    {player.rating}
                  </div>

                  {/* Player Info Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{player.name}</h3>
                    <p className="text-sm text-zinc-300">{player.realName}</p>
                    <Badge className="mt-2 bg-purple-500/20 text-purple-400 border-purple-500/30">
                      {player.role}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">{player.game}</span>
                    <span className="text-cyan-400 font-semibold">{player.team}</span>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-zinc-900 rounded-lg p-3">
                      <div className="flex items-center justify-center mb-1">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                      </div>
                      <p className="text-lg font-bold text-white">{player.wins}</p>
                      <p className="text-xs text-zinc-500">Wins</p>
                    </div>
                    <div className="bg-zinc-900 rounded-lg p-3">
                      <div className="flex items-center justify-center mb-1">
                        <Target className="w-4 h-4 text-purple-500" />
                      </div>
                      <p className="text-lg font-bold text-white">{player.tournaments}</p>
                      <p className="text-xs text-zinc-500">Events</p>
                    </div>
                    <div className="bg-zinc-900 rounded-lg p-3">
                      <div className="flex items-center justify-center mb-1">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                      <p className="text-lg font-bold text-white">{player.rating}</p>
                      <p className="text-xs text-zinc-500">Rating</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
