export const roles = {
  ADMIN: "admin",
  HR: "hr",
  EMPLOYEE: "employee",
};

export const canAccessPayroll = (role: string) => {
  return role === roles.ADMIN || role === roles.HR;
};
