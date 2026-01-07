import { Calendar, MapPin, Clock, Users, Video, Bell } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { motion } from "motion/react";

export function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: "CS:GO Major 2026 - Group Stage",
      game: "Counter-Strike",
      date: "Feb 5, 2026",
      time: "14:00 UTC",
      location: "Stockholm, Sweden",
      attendees: "5,420",
      status: "live",
      type: "Tournament",
    },
    {
      id: 2,
      title: "Valorant Champions Tour - Playoffs",
      game: "Valorant",
      date: "Mar 1, 2026",
      time: "18:00 UTC",
      location: "Los Angeles, USA",
      attendees: "8,920",
      status: "upcoming",
      type: "Tournament",
    },
    {
      id: 3,
      title: "Community Meetup & Workshop",
      game: "Multi-Game",
      date: "Jan 20, 2026",
      time: "16:00 UTC",
      location: "Online",
      attendees: "2,150",
      status: "upcoming",
      type: "Community",
    },
  ];

  const pastEvents = [
    {
      id: 4,
      title: "League of Legends World Championship",
      game: "League of Legends",
      date: "Jan 15, 2026",
      location: "Seoul, South Korea",
      attendees: "12,500",
      highlights: "Available",
    },
    {
      id: 5,
      title: "Dota 2 International - Finals",
      game: "Dota 2",
      date: "Dec 28, 2025",
      location: "Singapore",
      attendees: "15,800",
      highlights: "Available",
    },
  ];

  return (
    <section id="events" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-semibold">Events Calendar</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Upcoming Events
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Never miss a tournament, meetup, or community event
          </p>
        </motion.div>

        {/* Events Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-zinc-900 mb-8">
              <TabsTrigger value="upcoming" className="data-[state=active]:bg-purple-600">
                Upcoming Events
              </TabsTrigger>
              <TabsTrigger value="past" className="data-[state=active]:bg-purple-600">
                Past Events
              </TabsTrigger>
            </TabsList>

            {/* Upcoming Events */}
            <TabsContent value="upcoming" className="space-y-6">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="bg-zinc-900 border-zinc-800 hover:border-purple-500/50 transition-all overflow-hidden group">
                    <div className="grid md:grid-cols-[auto,1fr,auto] gap-6 p-6">
                      {/* Date Badge */}
                      <div className="flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 to-cyan-600 rounded-xl p-4 min-w-[100px]">
                        <span className="text-3xl font-bold text-white">
                          {new Date(event.date).getDate()}
                        </span>
                        <span className="text-sm text-white/80">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                        </span>
                      </div>

                      {/* Event Details */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              {event.status === "live" && (
                                <Badge className="bg-red-500/20 text-red-400 border-red-500/30 animate-pulse">
                                  🔴 Live Now
                                </Badge>
                              )}
                              <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                                {event.type}
                              </Badge>
                            </div>
                            <CardTitle className="text-white text-xl mb-2">{event.title}</CardTitle>
                            <CardDescription className="text-purple-400">{event.game}</CardDescription>
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-zinc-400">
                            <Clock className="w-4 h-4" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-zinc-400">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-zinc-400">
                            <Users className="w-4 h-4" />
                            <span>{event.attendees} attending</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col gap-2 justify-center">
                        {event.status === "live" ? (
                          <Button className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
                            <Video className="w-4 h-4" />
                            Watch Live
                          </Button>
                        ) : (
                          <Button variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800 flex items-center gap-2">
                            <Bell className="w-4 h-4" />
                            Remind Me
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            {/* Past Events */}
            <TabsContent value="past" className="space-y-6">
              {pastEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="bg-zinc-900 border-zinc-800 hover:border-purple-500/50 transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                              Completed
                            </Badge>
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                              {event.highlights}
                            </Badge>
                          </div>
                          <CardTitle className="text-white text-xl mb-2">{event.title}</CardTitle>
                          <CardDescription className="text-purple-400">{event.game}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid sm:grid-cols-3 gap-4 text-sm mb-4">
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Calendar className="w-4 h-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-zinc-400">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Users className="w-4 h-4" />
                          <span>{event.attendees} attended</span>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full border-zinc-700 text-white hover:bg-zinc-800 flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        Watch Highlights
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Subscribe CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-r from-purple-900/50 to-cyan-900/50 border-purple-500/30">
            <CardContent className="p-8 text-center">
              <Bell className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Never Miss an Event</h3>
              <p className="text-zinc-300 mb-6">Subscribe to get notifications about upcoming tournaments and events</p>
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
                Subscribe to Calendar
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
