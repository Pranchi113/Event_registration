import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, Mail, Sparkles, Zap } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="relative inline-block mb-4">
            <div className="flex items-center justify-center w-16 h-16 gradient-primary text-primary-foreground rounded-2xl shadow-lg glow-primary">
              <Mail className="h-8 w-8" />
            </div>
            <Zap className="absolute -top-2 -right-2 h-6 w-6 text-accent animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Check Your Email!</h1>
          <p className="text-muted-foreground">We've sent you a confirmation link</p>
        </div>

        <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl gradient-text flex items-center justify-center gap-2">
              <Sparkles className="h-6 w-6" />
              Almost There!
            </CardTitle>
            <CardDescription>Your account has been created successfully</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <p className="text-sm text-foreground">
                We've sent a confirmation email to your inbox. Please click the link in the email to verify your account
                before signing in.
              </p>
            </div>
            <div className="space-y-3">
              <Link href="/auth/login">
                <Button className="w-full gradient-primary hover:opacity-90 transition-all duration-300 shadow-lg glow-primary">
                  <Calendar className="h-4 w-4 mr-2" />
                  Go to Login
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="w-full border-primary/20 hover:bg-primary/10 bg-transparent">
                  Back to Events
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
