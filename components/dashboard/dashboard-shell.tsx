import type { DashboardData } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function StatusBadge({ status }: { status: string }) {
  const variant =
    status === "Paid"
      ? "secondary"
      : status === "Overdue"
      ? "destructive"
      : "outline";

  return <Badge variant={variant as any}>{status}</Badge>;
}

export default function DashboardShell({ data }: { data: DashboardData }) {
  const unpaidCount = data.invoices.filter((i) => i.status !== "Paid").length;
  const vehicle = data.vehicles[0];
  const next = data.nextAppointment;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Client Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back, <span className="font-semibold">{data.customer.name}</span>.
          View appointments, invoices, and vehicle info.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Next appointment</CardDescription>
            <CardTitle className="text-lg">{next.date} @ {next.time}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {next.type}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Unpaid invoices</CardDescription>
            <CardTitle className="text-lg">{unpaidCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Pay to avoid delays
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Vehicle</CardDescription>
            <CardTitle className="text-lg">{vehicle?.reg ?? "—"}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : "No vehicle on file"}
          </CardContent>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Upcoming appointment */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming appointment</CardTitle>
            <CardDescription>Your next booking with the garage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-2 text-sm">
              <Row k="Type" v={next.type} />
              <Row k="Date" v={next.date} />
              <Row k="Time" v={next.time} />
              <Row k="Vehicle" v={next.vehicleReg} />
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="outline">{next.status}</Badge>
              </div>
            </div>

            <Separator />

            <div className="flex flex-wrap gap-2">
              <Button>Reschedule</Button>
              <Button variant="outline">Cancel</Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>Common client actions</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Button className="w-full">Book appointment</Button>
            <Button className="w-full" variant="outline">Pay invoice</Button>
            <Button className="w-full" variant="outline">Upload documents</Button>
            <Button className="w-full" variant="outline">Contact garage</Button>
          </CardContent>
        </Card>

        {/* Invoices */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Invoices</CardTitle>
            <CardDescription>Outstanding and paid invoices</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.invoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-medium">{inv.id}</TableCell>
                    <TableCell>{inv.date}</TableCell>
                    <TableCell>{inv.vehicleReg}</TableCell>
                    <TableCell className="text-right">{inv.total}</TableCell>
                    <TableCell className="text-right">
                      <StatusBadge status={inv.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button>Pay selected</Button>
              <Button variant="outline">Download PDF</Button>
            </div>
          </CardContent>
        </Card>

        {/* Vehicle */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicle</CardTitle>
            <CardDescription>MOT and service overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {vehicle ? (
              <>
                <Row k="Registration" v={vehicle.reg} />
                <Row k="Vehicle" v={`${vehicle.year} ${vehicle.make} ${vehicle.model}`} />
                <Row k="MOT due" v={vehicle.motDue} />
                <Row k="Last service" v={vehicle.lastService} />
                <Separator className="my-2" />
                <Button variant="outline" className="w-full">
                  Upload MOT / Service docs
                </Button>
              </>
            ) : (
              <p className="text-muted-foreground">No vehicle on file.</p>
            )}
          </CardContent>
        </Card>

        {/* Messages */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Messages</CardTitle>
            <CardDescription>Updates from the garage</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {data.messages.map((m) => (
              <div key={m.id} className="rounded-lg border p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="font-semibold">{m.title}</div>
                  <div className="text-xs text-muted-foreground">{m.date}</div>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{m.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-semibold">{v}</span>
    </div>
  );
}
