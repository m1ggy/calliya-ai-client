import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-6">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-6xl">404</CardTitle>
          <CardDescription className="text-base">
            The page you’re looking for doesn’t exist or has been moved.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex justify-center gap-3">
          <Button onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>

          <Button variant="outline" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
