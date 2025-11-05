import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function PrescriptionsList() {
  const prescriptions = [
    {
      id: "1",
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "Ongoing",
      issuedBy: "Dr. Smith",
      refillsRemaining: 2,
    },
    {
      id: "2",
      medication: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "Ongoing",
      issuedBy: "Dr. Smith",
      refillsRemaining: 1,
    },
    {
      id: "3",
      medication: "Aspirin",
      dosage: "81mg",
      frequency: "Once daily",
      duration: "As needed",
      issuedBy: "Dr. Johnson",
      refillsRemaining: 3,
    },
  ]

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-foreground">Active Prescriptions</h3>
        <Link href="/dashboard/patient/prescriptions">
          <Button variant="outline" size="sm" className="text-base bg-transparent">
            View All
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {prescriptions.map((rx) => (
          <div key={rx.id} className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold text-foreground">{rx.medication}</h4>
                <p className="text-sm text-muted-foreground">Prescribed by {rx.issuedBy}</p>
              </div>
              <Badge
                className={`text-xs ${
                  rx.refillsRemaining > 1 ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                }`}
              >
                {rx.refillsRemaining} refills
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Dosage</p>
                <p className="font-medium text-foreground">{rx.dosage}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Frequency</p>
                <p className="font-medium text-foreground">{rx.frequency}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Duration</p>
                <p className="font-medium text-foreground">{rx.duration}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
