import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Hospital, FileText, Calendar, MessageCircle } from "lucide-react"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5">
      {/* Header */}
      <header className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">HC</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">HealthConnect</h1>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Link href="/auth/login">
              <Button variant="outline" size="sm" className="text-xs sm:text-base bg-transparent">
                Log In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="sm" className="text-xs sm:text-base">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-foreground text-balance">Healthcare Made Simple & Accessible</h2>
            <p className="text-xl text-muted-foreground text-balance">
              HealthConnect bridges the gap between hospitals and patients with secure communication, appointment
              scheduling, and comprehensive health management designed for everyone, especially seniors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/signup?role=patient">
                <Button size="lg" className="text-base w-full sm:w-auto">
                  I'm a Patient
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button variant="outline" size="lg" className="text-base w-full sm:w-auto bg-transparent">
                  I'm a Healthcare Provider
                </Button>
              </Link>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl h-96 flex items-center justify-center border border-border">
            <div className="text-center space-y-4">
              <Hospital className="w-24 h-24 mx-auto text-primary" />
              <p className="text-muted-foreground text-lg">Secure Healthcare Platform</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-secondary/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-foreground mb-12 text-center">
            Everything You Need for Better Healthcare
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 border border-border hover:border-primary/50 transition-colors">
              <FileText className="w-8 h-8 mb-3 text-primary" />
              <h4 className="text-lg font-semibold text-foreground mb-2">Patient Records</h4>
              <p className="text-muted-foreground">
                Secure access to medical history, diagnoses, test results, and treatment records in one place.
              </p>
            </Card>
            <Card className="p-6 border border-border hover:border-primary/50 transition-colors">
              <Calendar className="w-8 h-8 mb-3 text-primary" />
              <h4 className="text-lg font-semibold text-foreground mb-2">Smart Scheduling</h4>
              <p className="text-muted-foreground">
                Easy appointment booking and management with automated reminders for upcoming checkups.
              </p>
            </Card>
            <Card className="p-6 border border-border hover:border-primary/50 transition-colors">
              <MessageCircle className="w-8 h-8 mb-3 text-primary" />
              <h4 className="text-lg font-semibold text-foreground mb-2">Direct Communication</h4>
              <p className="text-muted-foreground">
                Secure messaging with healthcare providers for quick follow-ups and medical questions.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="bg-primary text-primary-foreground p-12 text-center space-y-6">
          <h3 className="text-3xl font-bold">Ready to Take Control of Your Health?</h3>
          <p className="text-lg max-w-2xl mx-auto">
            Join thousands of patients and healthcare providers using HealthConnect for better, more secure healthcare
            management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" variant="secondary" className="text-base w-full sm:w-auto">
                Sign Up Today
              </Button>
            </Link>
            <Link href="#contact">
              <Button
                variant="outline"
                size="lg"
                className="text-base text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 bg-transparent w-full sm:w-auto"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2025 HealthConnect. Secure healthcare for everyone.</p>
        </div>
      </footer>
    </main>
  )
}
