import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bell, Calendar, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">RemindTogether</span>
          </div>
          <nav className="flex items-center space-x-4">
            <Link href="/api/auth/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/api/auth/signin">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="container grid items-center gap-6 pb-8 pt-6 md:py-10">
          <div className="flex max-w-[980px] flex-col items-start gap-2">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-4xl">
              Collaborative Reminders <br className="hidden sm:inline" />
              for Teams and Families.
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground">
              Create rooms, invite members, and manage shared reminders effortlessly.
              Never miss a deadline or event again.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/api/auth/signin">
              <Button size="lg" className="gap-2">
                Start Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
        <section className="container grid grid-cols-1 gap-4 md:grid-cols-3 md:py-12">
           <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
             <div className="flex items-center gap-4 mb-4">
               <div className="p-2 bg-primary/10 rounded-full">
                 <Users className="h-6 w-6 text-primary" />
               </div>
               <h3 className="font-semibold text-xl">Collaborative Rooms</h3>
             </div>
             <p className="text-muted-foreground">Create dedicated spaces for different groups. Invite friends, family, or colleagues instantly.</p>
           </div>
           <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
             <div className="flex items-center gap-4 mb-4">
               <div className="p-2 bg-primary/10 rounded-full">
                 <Calendar className="h-6 w-6 text-primary" />
               </div>
               <h3 className="font-semibold text-xl">Smart Scheduling</h3>
             </div>
             <p className="text-muted-foreground">Set precise dates and times. Support for recurring reminders coming soon.</p>
           </div>
           <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
             <div className="flex items-center gap-4 mb-4">
               <div className="p-2 bg-primary/10 rounded-full">
                 <Bell className="h-6 w-6 text-primary" />
               </div>
               <h3 className="font-semibold text-xl">Instant Notifications</h3>
             </div>
             <p className="text-muted-foreground">Everyone in the room gets notified via email when a reminder is due.</p>
           </div>
        </section>
      </main>
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for MAD athon.
          </p>
        </div>
      </footer>
    </div>
  )
}
