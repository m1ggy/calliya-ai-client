import { auth } from '@/lib/firebase'
import { signOut } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const stats = [
  {
    title: 'Active Clients',
    value: '128',
    description: 'Clients currently enrolled in automated call programs',
  },
  {
    title: 'Calls Today',
    value: '342',
    description: 'Wellness, reassurance, and reminder calls scheduled today',
  },
  {
    title: 'Completed Calls',
    value: '289',
    description: 'Successfully completed AI-supported calls',
  },
  {
    title: 'Needs Follow-up',
    value: '17',
    description: 'Calls flagged for staff review or manual outreach',
  },
]

const callPrograms = [
  {
    title: 'Wellness Checks',
    value: '96 active',
    description: 'Routine check-ins to monitor client well-being and safety.',
  },
  {
    title: 'Appointment Reminders',
    value: '41 scheduled',
    description:
      'Upcoming appointment reminder calls with confirmation tracking.',
  },
  {
    title: 'Reassurance Calls',
    value: '58 active',
    description: 'Regular comfort calls for clients who may feel isolated.',
  },
]

const recentActivity = [
  {
    client: 'Maria Santos',
    type: 'Wellness Check',
    status: 'Completed',
    time: '9:15 AM',
  },
  {
    client: 'Robert Hill',
    type: 'Appointment Reminder',
    status: 'Confirmed',
    time: '10:05 AM',
  },
  {
    client: 'Linda Carter',
    type: 'Reassurance Call',
    status: 'Needs Follow-up',
    time: '10:42 AM',
  },
  {
    client: 'James Wilson',
    type: 'Wellness Check',
    status: 'No Answer',
    time: '11:20 AM',
  },
]

export default function DashboardPage() {
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut(auth)
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b bg-background">
        <div className="flex h-16 items-center justify-between px-6">
          <div>
            <h1 className="text-xl font-semibold">Calliya Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Monitor AI-supported care calls and client activity.
            </p>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      <main className="p-6">
        <div className="mx-auto max-w-7xl space-y-6">
          <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <Card key={item.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {item.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-3xl font-bold">{item.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-3">
            {callPrograms.map((program) => (
              <Card key={program.title}>
                <CardHeader>
                  <CardTitle>{program.title}</CardTitle>
                  <CardDescription>{program.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <p className="text-2xl font-semibold">{program.value}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recent Call Activity</CardTitle>
                <CardDescription>
                  Latest automated calls across your client list.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div
                      key={`${activity.client}-${activity.time}`}
                      className="flex items-center justify-between rounded-lg border p-4"
                    >
                      <div>
                        <p className="font-medium">{activity.client}</p>
                        <p className="text-sm text-muted-foreground">
                          {activity.type}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-medium">{activity.status}</p>
                        <p className="text-xs text-muted-foreground">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Today’s Priority</CardTitle>
                <CardDescription>
                  Items that may need human review.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="rounded-lg border p-4">
                  <p className="text-2xl font-bold">17</p>
                  <p className="text-sm text-muted-foreground">
                    Clients need follow-up after missed, failed, or concerning
                    call responses.
                  </p>
                </div>

                <Button className="w-full">Review Follow-ups</Button>
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Client Coverage</CardTitle>
                <CardDescription>
                  Overview of active client monitoring.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Clients with active schedules</span>
                  <span className="font-medium">112</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span>Clients without schedules</span>
                  <span className="font-medium">16</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span>Clients with upcoming appointments</span>
                  <span className="font-medium">41</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Call Performance</CardTitle>
                <CardDescription>
                  Summary of automated call outcomes today.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Completed</span>
                  <span className="font-medium">289</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span>No answer</span>
                  <span className="font-medium">31</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span>Failed</span>
                  <span className="font-medium">5</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span>Flagged</span>
                  <span className="font-medium">17</span>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </div>
  )
}
