import { TrendingUp, Users, Trophy, DollarSign, Gamepad2, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { motion } from "motion/react";

export function Stats() {
  const globalStats = [
    {
      icon: Users,
      value: "524,892",
      label: "Active Players",
      change: "+12.5%",
      trend: "up",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Trophy,
      value: "1,247",
      label: "Live Tournaments",
      change: "+8.3%",
      trend: "up",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      icon: DollarSign,
      value: "$52.4M",
      label: "Total Prize Pool",
      change: "+15.7%",
      trend: "up",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Gamepad2,
      value: "45",
      label: "Supported Games",
      change: "+3 new",
      trend: "up",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Globe,
      value: "142",
      label: "Countries",
      change: "+5 this month",
      trend: "up",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: TrendingUp,
      value: "98.2%",
      label: "User Satisfaction",
      change: "+2.1%",
      trend: "up",
      color: "from-blue-500 to-blue-600",
    },
  ];

  const topGames = [
    { name: "League of Legends", players: "125K", percentage: 85 },
    { name: "Counter-Strike 2", players: "98K", percentage: 75 },
    { name: "Valorant", players: "87K", percentage: 65 },
    { name: "Dota 2", players: "76K", percentage: 60 },
    { name: "Fortnite", players: "54K", percentage: 45 },
  ];

  return (
    <section id="stats" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full mb-4">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-semibold">Platform Statistics</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Live Global Stats
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Real-time insights from the esports community worldwide
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {globalStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-zinc-900 border-zinc-800 hover:border-purple-500/30 transition-all overflow-hidden group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-green-400 text-sm font-semibold">
                      <TrendingUp className="w-4 h-4" />
                      {stat.change}
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                  <p className="text-zinc-400">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Top Games Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white text-2xl flex items-center gap-2">
                <Gamepad2 className="w-6 h-6 text-purple-400" />
                Top Games by Active Players
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {topGames.map((game, index) => (
                  <motion.div
                    key={game.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-zinc-600">#{index + 1}</span>
                        <div>
                          <h4 className="text-white font-semibold">{game.name}</h4>
                          <p className="text-sm text-zinc-400">{game.players} active players</p>
                        </div>
                      </div>
                      <span className="text-purple-400 font-semibold">{game.percentage}%</span>
                    </div>
                    <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${game.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
