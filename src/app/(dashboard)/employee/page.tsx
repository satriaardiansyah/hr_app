"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

interface Employee {
  id: number;
  name: string;
  email: string;
  position: string;
  salary: number;
}

export default function EmployeePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("/api/employee");
    setEmployees(res.data);
  };

  const deleteEmployee = async (id: number) => {
    await axios.delete(`/api/employee/${id}`);
    toast.success("Employee deleted");
    fetchEmployees();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>

      <div className="grid gap-4">
        {employees.map((emp) => (
          <Card key={emp.id} className="p-4 flex justify-between">
            <div>
              <p className="font-bold">{emp.name}</p>
              <p>{emp.email}</p>
              <p>{emp.position}</p>
              <p>Rp {emp.salary}</p>
            </div>

            <Button
              variant="destructive"
              onClick={() => deleteEmployee(emp.id)}
            >
              Delete
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}