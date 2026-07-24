import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "@/global/api/axiosInstance";
import { extractList } from "@/utils/extractList";
import { endpoints } from "@/global/api/endpoints";
import { Appointment, Doctor } from "@/types/doctor.types";
import { extractMessage } from "@/utils/extractMessage";

interface AdminState {
  doctors: Doctor[];
  selectedDoctor: Doctor | null;
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  doctors: [],
  selectedDoctor: null,
  appointments: [],
  loading: false,
  error: null,
};

export const fetchAdminDoctorList = createAsyncThunk(
  "admin/fetchDoctorList",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(endpoints.adminDoctorList);
      return extractList<Doctor>(data);
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load doctors"));
    }
  }
);

export const fetchDoctorDetails = createAsyncThunk(
  "admin/fetchDoctorDetails",
  async (id: string, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(endpoints.doctorDetails(id));
      return (data?.data || data) as Doctor;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load doctor details"));
    }
  }
);

export const updateDoctor = createAsyncThunk(
  "admin/updateDoctor",
  async (payload: Partial<Doctor> & { id: string }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.doctorUpdate, payload);
      return data;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not update doctor"));
    }
  }
);

export const deleteDoctor = createAsyncThunk(
  "admin/deleteDoctor",
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.post(endpoints.doctorDelete, { id });
      return id;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not delete doctor"));
    }
  }
);

export const fetchAdminAppointmentList = createAsyncThunk(
  "admin/fetchAppointmentList",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(endpoints.adminAppointmentList);
      return extractList<Appointment>(data);
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load appointments"));
    }
  }
);

export const acceptAppointment = createAsyncThunk(
  "admin/acceptAppointment",
  async (id: string, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.adminAppointmentAccept(id));
      return { id, data };
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not accept appointment"));
    }
  }
);

export const cancelAppointment = createAsyncThunk(
  "admin/cancelAppointment",
  async (id: string, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.adminAppointmentCancel(id));
      return { id, data };
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not cancel appointment"));
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDoctorList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminDoctorList.fulfilled, (state, action) => {
        state.loading = false;
        state.doctors = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAdminDoctorList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchDoctorDetails.fulfilled, (state, action) => {
        state.selectedDoctor = action.payload;
      })
      .addCase(deleteDoctor.fulfilled, (state, action) => {
        state.doctors = state.doctors.filter((d) => d._id !== action.payload);
      })
      .addCase(fetchAdminAppointmentList.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAdminAppointmentList.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAdminAppointmentList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(acceptAppointment.fulfilled, (state, action) => {
        const appt = state.appointments.find((a) => a._id === action.payload.id);
        if (appt) appt.status = "accepted";
      })
      .addCase(cancelAppointment.fulfilled, (state, action) => {
        const appt = state.appointments.find((a) => a._id === action.payload.id);
        if (appt) appt.status = "cancelled";
      });
  },
});

export default adminSlice.reducer;
