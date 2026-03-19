import { SplineSceneBasic } from "@/components/ui/spline-scene-basic"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Star, Users, Zap, TrendingUp, MessageSquare } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 mt-10">
        <SplineSceneBasic />
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-10 bg-zinc-900/50 rounded-3xl border border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-bold text-blue-500">99.9%</h3>
            <p className="text-zinc-400">Success Rate</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-bold text-blue-500">500+</h3>
            <p className="text-zinc-400">Projects Completed</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-bold text-blue-500">24/7</h3>
            <p className="text-zinc-400">AI Support</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-4xl font-bold text-blue-500">45%</h3>
            <p className="text-zinc-400">Efficiency Boost</p>
          </div>
        </div>
      </section>

      {/* Brief Services */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Core AI Services</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            We provide cutting-edge AI automation solutions tailored for modern businesses.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-zinc-900 border-white/5">
            <CardHeader>
              <Zap className="w-10 h-10 text-blue-500 mb-2" />
              <CardTitle>Process Automation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400">Streamline your workflows with intelligent AI agents that handle repetitive tasks with precision.</p>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900 border-white/5">
            <CardHeader>
              <TrendingUp className="w-10 h-10 text-blue-500 mb-2" />
              <CardTitle>Data Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400">Unlock insights from your data using advanced machine learning models and predictive analytics.</p>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900 border-white/5">
            <CardHeader>
              <MessageSquare className="w-10 h-10 text-blue-500 mb-2" />
              <CardTitle>Conversational AI</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400">Enhance customer experience with sophisticated chatbots and voice assistants that sound human.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="container mx-auto px-4 py-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Client Success Stories</h2>
          <div className="flex justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
            ))}
          </div>
          <p className="text-zinc-400">Rated 4.9/5 by our enterprise partners</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Sarah Chen",
              role: "CTO, TechFlow",
              text: "The AI automation implemented by this team reduced our manual entry tasks by 80%. It's a game changer.",
              image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
            },
            {
              name: "Marcus Rodriguez",
              role: "Director of Operations, GlobalLogistics",
              text: "Unparalleled support and cutting-edge technology. Our efficiency has never been higher.",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
            },
            {
              name: "Elena Petrova",
              role: "Founder, InnovateRetail",
              text: "The conversational AI they built for us understands our customers better than our previous helpdesk.",
              image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
            }
          ].map((review, i) => (
            <Card key={i} className="bg-zinc-900 border-white/5 flex flex-col">
              <CardContent className="pt-6 flex-grow">
                <p className="italic text-zinc-300 mb-6">"{review.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full border border-white/10" />
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <p className="text-xs text-zinc-500">{review.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-zinc-500 text-sm">© 2026 AI Auto Automation Services. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
