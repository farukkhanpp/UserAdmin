/**
 * Every backend route lives here, in one place.
 * If a route changes on the server, this is the only file that needs an edit.
 */
export const endpoints = {
  // ---------- Auth ----------
  register: "auth/register",
  login: "auth/login",
  verifyOtp: "auth/verify_otp",
  resetLink: "auth/resetlink",
  resetPassword: (id: string, token: string) => (id ? `reset-password/${id}/${token}` : `reset-password/${token}`),
  refreshToken: "refresh-token",
  logout: "user/logout",

  // ---------- User ----------
  userDashboard: "user/dashboard",
  userDoctorList: "user/doctor/list",
  userSlotList: "user/slot/list",
  userHistory: "user/history",
  diagnosticNearby: "diagnostic/nearby",

  // ---------- Doctor ----------
  doctorAppointment: "doctor/appointment",

  // ---------- Admin: Departments ----------
  departmentCreate: "admin/doctor/department",
  departmentList: "admin/departments/list",
  departmentUpdate: "admin/department/update",
  departmentDelete: "admin/department/delete",
  departmentDoctors: (departmentId: string) => `admin/departments/${departmentId}/doctors`,

  // ---------- Admin: Doctors ----------
  adminDoctorList: "admin/doctor/list",
  doctorDetails: (id: string) => `admin/doctor/details/${id}`,
  doctorUpdate: "admin/doctor/update",
  doctorDelete: "admin/doctor/delete",

  // ---------- Admin: Appointments ----------
  adminAppointmentList: "admin/doctor/appointment/list",
  adminAppointmentAccept: (id: string) => `admin/doctor/appointment/${id}`,
  adminAppointmentCancel: (id: string) => `admin/doctor/appointment/cancelld/${id}`,
} as const;
