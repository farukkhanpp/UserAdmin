import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "@/global/api/axiosInstance";
import { extractList } from "@/utils/extractList";
import { endpoints } from "@/global/api/endpoints";
import { Appointment, BookAppointmentPayload, DiagnosticCenter } from "@/types/doctor.types";
import type { RootState } from "@/redux/store";
import { logoutUser } from "@/redux/slices/authSlice";
import { tokenStorage } from "@/utils/tokenStorage";
import { extractMessage } from "@/utils/extractMessage";

interface AppointmentState {
  history: Appointment[];
  diagnostics: DiagnosticCenter[];
  loading: boolean;
  booking: boolean;
  error: string | null;
}

const initialState: AppointmentState = {
  history: [],
  diagnostics: [],
  loading: false,
  booking: false,
  error: null,
};

export const bookAppointment = createAsyncThunk(
  "appointment/book",
  async (payload: BookAppointmentPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.doctorAppointment, payload);
      return data;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not book the appointment"));
    }
  }
);

export const fetchUserHistory = createAsyncThunk(
  "appointment/fetchUserHistory",
  async (params: { doctorId?: string } | undefined, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const userId = state.auth.user?._id || tokenStorage.resolveUserId();
      const baseParams = params?.doctorId ? { doctorId: params.doctorId } : {};

      // First try scoped to userId (what the backend contract asks for).
      const { data } = await axiosInstance.get(endpoints.userHistory, {
        params: { ...(userId ? { userId } : {}), ...baseParams },
      });
      const list = extractList<Appointment>(data);
      if (list.length > 0 || !userId) return list;

      // Came back empty while we sent a userId — the backend might actually
      // key off the auth token alone and treat an extra userId as a filter
      // that matches nothing. Retry without it before giving up, so history
      // still shows up either way.
      const retry = await axiosInstance.get(endpoints.userHistory, { params: baseParams });
      return extractList<Appointment>(retry.data);
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load your appointment history"));
    }
  }
);

export const fetchNearbyDiagnostics = createAsyncThunk(
  "appointment/fetchNearbyDiagnostics",
  async (coords: { lat: number; lng: number } | undefined, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(endpoints.diagnosticNearby, {
        params: coords ? { latitude: coords.lat, longitude: coords.lng } : undefined,
      });
      return extractList<DiagnosticCenter>(data);
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load nearby diagnostic centers"));
    }
  }
);

const appointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(bookAppointment.pending, (state) => {
        state.booking = true;
        state.error = null;
      })
      .addCase(bookAppointment.fulfilled, (state) => {
        state.booking = false;
      })
      .addCase(bookAppointment.rejected, (state, action) => {
        state.booking = false;
        state.error = action.payload as string;
      })
      .addCase(fetchUserHistory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.history = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchUserHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchNearbyDiagnostics.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNearbyDiagnostics.fulfilled, (state, action) => {
        state.loading = false;
        state.diagnostics = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchNearbyDiagnostics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Wipe any previous user's data the moment logout happens, so a fresh
      // login always starts from a clean slate (fixes stale counts like
      // "Completed visits" carrying over between different accounts).
      .addCase(logoutUser.fulfilled, () => initialState)
      .addCase(logoutUser.rejected, () => initialState);
  },
});

export default appointmentSlice.reducer;
