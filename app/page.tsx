import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Coffee, Users, Heart, MapPin } from "lucide-react";

export default function SaveHospitalityPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-6 py-20 space-y-16">
        {/* Hero */}
        <section className="text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold tracking-wide"
          >
            SAVE HOSPITALITY
          </motion.h1>
          <p className="text-xl text-gray-300">
            Where Britain still comes together.
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A collective reminder that the spaces we share — pubs, cafés,
            restaurants, hotels — are more than venues. They are where life
            happens.
          </p>
        </section>

        {/* Core Idea */}
        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">The Idea</h2>
          <Card className="bg-[#1a1a1c] border-gray-800">
            <CardContent className="p-8 space-y-4 text-gray-300">
              <p className="leading-relaxed">
                Britain is becoming increasingly disconnected. We are more
                connected online, yet further apart in real life.
              </p>
              <p className="leading-relaxed">
                Hospitality remains one of the last spaces where people still
                meet, speak, celebrate, and reconnect naturally.
              </p>
              <p className="leading-relaxed font-semibold text-white">
                This is not just about an industry. It is about human
                connection.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Why it matters */}
        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">Why It Matters</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-[#1a1a1c] border-gray-800 hover:border-gray-700 transition">
              <CardContent className="p-8 space-y-3">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Connection
                </h3>
                <p className="text-gray-400">
                  Strangers still become familiar in these spaces without
                  effort or obligation.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-[#1a1a1c] border-gray-800 hover:border-gray-700 transition">
              <CardContent className="p-8 space-y-3">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Memory
                </h3>
                <p className="text-gray-400">
                  Birthdays, wakes, reunions, first dates — the moments that
                  shape our lives.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-[#1a1a1c] border-gray-800 hover:border-gray-700 transition">
              <CardContent className="p-8 space-y-3">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Coffee className="w-5 h-5" />
                  Ritual
                </h3>
                <p className="text-gray-400">
                  The daily routines that anchor us — morning coffee, evening
                  drinks, weekend gatherings.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-[#1a1a1c] border-gray-800 hover:border-gray-700 transition">
              <CardContent className="p-8 space-y-3">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Place
                </h3>
                <p className="text-gray-400">
                  These spaces define our communities and give us a sense of
                  belonging.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Workers */}
        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">The People Behind It</h2>
          <Card className="bg-[#1a1a1c] border-gray-800">
            <CardContent className="p-8 text-gray-300 space-y-3">
              <p className="leading-relaxed">
                ★ The bartender finishing late after everyone leaves.
              </p>
              <p className="leading-relaxed">
                ★ The chef working through weekends and holidays.
              </p>
              <p className="leading-relaxed">
                ★ The waiter missing family time so others can celebrate theirs.
              </p>
              <p className="leading-relaxed">
                ★ The hotel staff keeping everything running while the world
                sleeps.
              </p>
              <p className="leading-relaxed font-semibold text-white pt-2">
                These are the people who keep Britain connected.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Shared Moments */}
        <section className="text-center space-y-4">
          <h2 className="text-3xl font-semibold">Shared Moments</h2>
          <p className="text-lg text-gray-400">
            "Fancy a pint?" • "Been a while." • "What's the plan?"
          </p>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6">
          <h2 className="text-3xl font-semibold">Join the Movement</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Share your local. Share your memory. Remember the places that
            mattered.
          </p>
          <Button className="bg-white text-black hover:bg-gray-200 font-semibold px-8 py-6 text-lg">
            Save Hospitality
          </Button>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm pt-10 border-t border-gray-800">
          <p className="pt-10">
            Save Hospitality — Where Britain still comes together.
          </p>
        </footer>
      </div>
    </div>
  );
}
