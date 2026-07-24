import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "@/global/api/axiosInstance";
import { extractList } from "@/utils/extractList";
import { endpoints } from "@/global/api/endpoints";
import { Doctor, Slot, SlotListPayload } from "@/types/doctor.types";
import { extractMessage } from "@/utils/extractMessage";

interface DoctorState {
  list: Doctor[];
  slots: Slot[];
  loading: boolean;
  slotsLoading: boolean;
  error: string | null;
}

const initialState: DoctorState = {
  list: [],
  slots: [],
  loading: false,
  slotsLoading: false,
  error: null,
};

export const fetchDoctorList = createAsyncThunk(
  "doctor/fetchDoctorList",
  async (_, { rejectWithValue }) => {
    try {
      // Some backends silently cap list endpoints to a small default page
      // size unless a limit/page is explicitly requested. Send every common
      // alias so we get the full list back regardless of what the backend
      // calls it.
      const { data } = await axiosInstance.post(endpoints.userDoctorList, {
        page: 1,
        limit: 100,
        perPage: 100,
        pageSize: 100,
      });
      return extractList<Doctor>(data);
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load doctors"));
    }
  }
);

export const fetchSlotList = createAsyncThunk(
  "doctor/fetchSlotList",
  async (payload: SlotListPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.userSlotList, payload);
      return extractList<Slot>(data);
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load available slots"));
    }
  }
);

const doctorSlice = createSlice({
  name: "doctor",
  initialState,
  reducers: {
    clearSlots(state) {
      state.slots = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctorList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctorList.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchDoctorList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchSlotList.pending, (state) => {
        state.slotsLoading = true;
      })
      .addCase(fetchSlotList.fulfilled, (state, action) => {
        state.slotsLoading = false;
        state.slots = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchSlotList.rejected, (state, action) => {
        state.slotsLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSlots } = doctorSlice.actions;
export default doctorSlice.reducer;
