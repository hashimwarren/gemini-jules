import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { EmployeeForm } from "@/components/employee-form";
import { getEmployees, deleteEmployee } from "@/lib/actions";
import { SignedIn, SignedOut } from "@/components/auth";
import Link from "next/link";

export default async function Home() {
  const employees = await getEmployees();

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <SignedIn>
        <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
          <h1 className="text-4xl font-bold">Employee Directory</h1>
          <EmployeeForm />
        </div>
        <div className="w-full max-w-5xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Avatar</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <img
                      className="h-10 w-10 rounded-full"
                      src={employee.avatar}
                      alt={employee.name}
                    />
                  </TableCell>
                  <TableCell>{employee.name}</TableCell>
                  <TableCell>{employee.email}</TableCell>
                  <TableCell>{employee.title}</TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>
                    <EmployeeForm employee={employee} />
                    <form
                      action={async () => {
                        "use server";
                        await deleteEmployee(employee.id);
                      }}
                    >
                      <Button variant="destructive" size="sm">
                        Delete
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </SignedIn>
      <SignedOut>
        <div className="text-center">
          <h1 className="text-4xl font-bold">Welcome to the Employee Directory</h1>
          <p className="mt-4 text-lg">Please sign in to continue</p>
          <Button asChild className="mt-8">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </SignedOut>
    </main>
  );
}