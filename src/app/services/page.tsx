import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Bot, Database, Globe, Lock, Rocket, ShieldCheck } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      title: "Custom AI Agents",
      description: "We build bespoke AI agents designed to handle your specific business logic and workflows.",
      features: ["Natural Language Processing", "Autonomous Task Execution", "Seamless Integration"],
      icon: <Bot className="w-12 h-12 text-blue-500" />
    },
    {
      title: "Predictive Analytics",
      description: "Harness the power of your data to predict market trends and customer behavior.",
      features: ["Real-time Data Processing", "Machine Learning Models", "Interactive Dashboards"],
      icon: <Database className="w-12 h-12 text-blue-500" />
    },
    {
      title: "Enterprise Automation",
      description: "Scalable automation solutions for large-scale operations and complex infrastructure.",
      features: ["Cloud Integration", "Legacy System Support", "24/7 Monitoring"],
      icon: <Rocket className="w-12 h-12 text-blue-500" />
    },
    {
      title: "AI Security & Compliance",
      description: "Ensure your AI implementations are secure, ethical, and compliant with global standards.",
      features: ["Data Privacy", "Ethical AI Audits", "Secure Infrastructure"],
      icon: <ShieldCheck className="w-12 h-12 text-blue-500" />
    }
  ]

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold mb-6">Our Services</h1>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
          Explore our comprehensive range of AI-driven solutions designed to transform your business efficiency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {services.map((service, i) => (
          <Card key={i} className="bg-zinc-900 border-white/5 overflow-hidden">
            <div className="p-8 md:flex gap-8">
              <div className="mb-6 md:mb-0">
                {service.icon}
              </div>
              <div>
                <CardTitle className="text-2xl mb-4">{service.title}</CardTitle>
                <p className="text-zinc-400 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-zinc-300">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-32 text-center bg-blue-600/10 border border-blue-500/20 rounded-3xl p-12">
        <h2 className="text-3xl font-bold mb-6">Ready to Automate?</h2>
        <p className="text-zinc-300 mb-8 max-w-xl mx-auto text-lg">
          Join hundreds of companies that have already revolutionized their operations with our AI solutions.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
          Schedule a Consultation
        </button>
      </section>
    </div>
  )
}
