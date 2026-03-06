"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { EmployeeTable } from "@/components/employee-table";

interface Employee {
  id: number;
  name: string;
  email: string;
  position: string;
  salary: number;
}

export default function EmployeePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    salary: "",
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("/api/employee");
    setEmployees(res.data);
  };

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await axios.put(`/api/employee/${editingId}`, {
          ...form,
          salary: Number(form.salary),
        });
        toast.success("Employee updated");
      } else {
        await axios.post("/api/employee", {
          ...form,
          salary: Number(form.salary),
        });
        toast.success("Employee created");
      }

      setForm({ name: "", email: "", position: "", salary: "" });
      setEditingId(null);
      setOpen(false);
      fetchEmployees();
    } catch (error) {
      toast.error("Gagal menyimpan data");
    }
  };

  const handleEdit = (emp: Employee) => {
    setForm({
      name: emp.name,
      email: emp.email,
      position: emp.position,
      salary: String(emp.salary),
    });
    setEditingId(emp.id);
    setOpen(true);
  };

  const deleteEmployee = async (id: number) => {
    try {
      const response = await axios.delete(`/api/employee/${id}`);
      toast.success(response.data.message);
      fetchEmployees();
    } catch (error) {
      console.error(error);
      toast.error("Gagal delete");
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Employee List</h2>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingId(null)}>Add Employee</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingId ? "Edit Employee" : "Add Employee"}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <Label>Position</Label>
                <Input
                  value={form.position}
                  onChange={(e) =>
                    setForm({ ...form, position: e.target.value })
                  }
                />
              </div>

              <div>
                <Label>Salary</Label>
                <Input
                  type="number"
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: e.target.value })}
                />
              </div>

              <Button onClick={handleSubmit} className="w-full">
                Save
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <EmployeeTable
        data={employees}
        onEdit={handleEdit}
        onDelete={deleteEmployee}
      />

      {/* <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Position</th>
              <th className="p-3 text-left">Salary</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t">
                <td className="p-3 font-medium">{emp.name}</td>
                <td className="p-3">{emp.email}</td>
                <td className="p-3">{emp.position}</td>
                <td className="p-3">Rp {emp.salary}</td>

                <td className="p-3">
                  <div className="flex gap-2 justify-center">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleEdit(emp)}
                    >
                      Edit
                    </Button>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteEmployee(emp.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> */}

      {/* <div className="grid gap-4">
        {employees.map((emp) => (
          <Card key={emp.id} className="p-4 flex justify-between">
            <div>
              <p className="font-bold">{emp.name}</p>
              <p>{emp.email}</p>
              <p>{emp.position}</p>
              <p>Rp {emp.salary}</p>
            </div>

            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => handleEdit(emp)}>
                Edit
              </Button>

              <Button
                variant="destructive"
                onClick={() => deleteEmployee(emp.id)}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div> */}
    </div>
  );
}
