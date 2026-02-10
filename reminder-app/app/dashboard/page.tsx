import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Settings, LogOut } from "lucide-react"
import { CreateRoomDialog } from "@/components/create-room-dialog"

export default async function Dashboard() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/api/auth/signin?callbackUrl=/dashboard")
  }

  // TODO: Fetch rooms from Prisma once environment is fixed
  // const rooms = await prisma.room.findMany(...)
  
  const rooms: any[] = [] 

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
         <div className="container flex h-14 items-center justify-between">
           <span className="font-bold">RemindTogether</span>
           <div className="flex items-center gap-4">
             <span className="text-sm text-muted-foreground">{session.user?.email}</span>
             <Link href="/api/auth/signout">
                <Button variant="ghost" size="icon">
                  <LogOut className="h-4 w-4" />
                </Button>
             </Link>
           </div>
         </div>
      </header>
      <main className="flex-1 container py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Your Rooms</h1>
          <CreateRoomDialog />
        </div>

        {rooms.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-in fade-in-50">
             <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted">
               <Plus className="h-5 w-5" />
             </div>
             <h3 className="mt-4 text-lg font-semibold">No rooms yet</h3>
             <p className="mb-4 text-sm text-muted-foreground">Create a room to start sharing reminders.</p>
             <CreateRoomDialog variant="outline" className="mt-4">
                Create your first room
             </CreateRoomDialog>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Room Cards will go here */}
          </div>
        )}
      </main>
    </div>
  )
}
