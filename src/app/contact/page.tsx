import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
          Have questions or want to learn more? Reach out to our AI experts today.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <div className="flex flex-col gap-8">
          <Card className="bg-zinc-900 border-white/5">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-blue-600/20 rounded-lg">
                <Mail className="w-6 h-6 text-blue-500" />
              </div>
              <CardTitle>Email Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400">support@aiauto.com</p>
              <p className="text-zinc-400 font-medium mt-2">Expect a response within 24 hours.</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-white/5">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-blue-600/20 rounded-lg">
                <Phone className="w-6 h-6 text-blue-500" />
              </div>
              <CardTitle>Call Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400">+1 (555) 123-4567</p>
              <p className="text-zinc-400 font-medium mt-2">Mon-Fri: 9am - 6pm EST</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-white/5">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-blue-600/20 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-500" />
              </div>
              <CardTitle>Visit Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400">123 AI Boulevard, Silicon Valley, CA 94025</p>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form Placeholder */}
        <Card className="bg-zinc-900 border-white/5 p-8">
          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-zinc-300">Full Name</label>
              <input type="text" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-zinc-300">Email Address</label>
              <input type="email" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="john@company.com" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-zinc-300">Subject</label>
              <input type="text" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="Service Inquiry" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-zinc-300">Message</label>
              <textarea rows={4} className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" placeholder="Tell us about your project..." />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 py-6 text-lg">Send Message</Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
