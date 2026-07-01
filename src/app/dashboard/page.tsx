import { UserButton } from "@clerk/nextjs"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/prisma"
import { DialogApp } from "./_components/editar";
import { AdicionarContato } from "./_components/adicionar";
const agendas = await prisma.agenda.findMany();
export default function DashboardPage() {
    const invoices = [
    {
        invoice: "INV001",
        paymentStatus: "Paid",
        totalAmount: "$250.00",
        paymentMethod: "Credit Card",
    },
    {
        invoice: "INV002",
        paymentStatus: "Pending",
        totalAmount: "$150.00",
        paymentMethod: "PayPal",
    },
    {
        invoice: "INV003",
        paymentStatus: "Unpaid",
        totalAmount: "$350.00",
        paymentMethod: "Bank Transfer",
    },
    {
        invoice: "INV004",
        paymentStatus: "Paid",
        totalAmount: "$450.00",
        paymentMethod: "Credit Card",
    },
    {
        invoice: "INV005",
        paymentStatus: "Paid",
        totalAmount: "$550.00",
        paymentMethod: "PayPal",
    },
    {
        invoice: "INV006",
        paymentStatus: "Pending",
        totalAmount: "$200.00",
        paymentMethod: "Bank Transfer",
    },
    {
        invoice: "INV007",
        paymentStatus: "Unpaid",
        totalAmount: "$300.00",
        paymentMethod: "Credit Card",
    },
    ]

  return (
    <div>
      <h1 className="text-bold text-center text-3xl">Dashboard</h1>
      <div className="flex justify-between">
        <AdicionarContato/>
        <div>
            <UserButton showName />
        </div>
      </div>
      
      <Table>
      <TableCaption>

      </TableCaption>
      <TableHeader>
        <TableRow>
            <TableHead>id</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>telefone</TableHead>
            <TableHead>email</TableHead>
            <TableHead className="text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {agendas.map((Agenda) => (
          <TableRow key={Agenda.id}>
            <TableCell>{Agenda.nome}</TableCell>
            <TableCell>{Agenda.telefone}</TableCell>
            <TableCell>{Agenda.email}</TableCell>
            <TableCell className="text-right">
                <Button size="icon" variant="outline">📝</Button>
                <Button size="icon" variant="destructive">🗑</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}
