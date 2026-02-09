export type DashboardData = {
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  vehicles: Array<{
    reg: string;
    make: string;
    model: string;
    year: number;
    motDue: string;
    lastService: string;
  }>;
  nextAppointment: {
    date: string;
    time: string;
    type: string;
    vehicleReg: string;
    status: "Booked" | "In Progress" | "Completed" | "Cancelled";
  };
  appointments: Array<{
    id: string;
    date: string;
    type: string;
    vehicleReg: string;
    status: "Booked" | "Completed" | "Cancelled";
  }>;
  invoices: Array<{
    id: string;
    date: string;
    vehicleReg: string;
    total: string;
    status: "Paid" | "Unpaid" | "Overdue";
  }>;
  messages: Array<{
    id: string;
    date: string;
    title: string;
    body: string;
  }>;
};

export const mockDashboardData: DashboardData = {
  customer: {
    name: "Ahmed Khan",
    email: "ahmed@example.com",
    phone: "+44 7xxx xxx xxx",
  },
  vehicles: [
    {
      reg: "AB12 CDE",
      make: "BMW",
      model: "320d",
      year: 2017,
      motDue: "2026-05-12",
      lastService: "2025-11-03",
    },
  ],
  nextAppointment: {
    date: "2026-02-14",
    time: "10:30",
    type: "MOT + Oil Service",
    vehicleReg: "AB12 CDE",
    status: "Booked",
  },
  appointments: [
    { id: "APT-001", date: "2026-02-14", type: "MOT + Oil Service", vehicleReg: "AB12 CDE", status: "Booked" },
    { id: "APT-000", date: "2025-11-03", type: "Full Service", vehicleReg: "AB12 CDE", status: "Completed" },
  ],
  invoices: [
    { id: "INV-1042", date: "2026-02-14", vehicleReg: "AB12 CDE", total: "£189.00", status: "Unpaid" },
    { id: "INV-1021", date: "2025-11-03", vehicleReg: "AB12 CDE", total: "£240.00", status: "Paid" },
  ],
  messages: [
    {
      id: "MSG-01",
      date: "2026-02-09",
      title: "Appointment confirmed",
      body: "Your MOT + Oil Service is confirmed for 14 Feb 2026 at 10:30.",
    },
    {
      id: "MSG-02",
      date: "2026-02-01",
      title: "MOT reminder",
      body: "Your MOT is due soon. Book early to avoid delays.",
    },
  ],
};
