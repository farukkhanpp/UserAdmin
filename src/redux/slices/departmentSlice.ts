import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "@/global/api/axiosInstance";
import { extractList } from "@/utils/extractList";
import { endpoints } from "@/global/api/endpoints";
import { Department } from "@/types/doctor.types";
import { extractMessage } from "@/utils/extractMessage";

interface DepartmentState {
  list: Department[];
  loading: boolean;
  saving: boolean;
  error: string | null;
}

const initialState: DepartmentState = {
  list: [],
  loading: false,
  saving: false,
  error: null,
};

export const fetchDepartments = createAsyncThunk(
  "department/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(endpoints.departmentList);
      return extractList<Department>(data);
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load departments"));
    }
  }
);

export const createDepartment = createAsyncThunk(
  "department/create",
  async (payload: { name: string; description?: string }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.departmentCreate, payload);
      return data;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not create department"));
    }
  }
);

export const updateDepartment = createAsyncThunk(
  "department/update",
  async (payload: { id: string; name: string; description?: string }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.departmentUpdate, payload);
      return data;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not update department"));
    }
  }
);

export const deleteDepartment = createAsyncThunk(
  "department/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await axiosInstance.post(endpoints.departmentDelete, { id });
      return id;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not delete department"));
    }
  }
);

const departmentSlice = createSlice({
  name: "department",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDepartments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createDepartment.pending, (state) => {
        state.saving = true;
      })
      .addCase(createDepartment.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(createDepartment.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload as string;
      })
      .addCase(updateDepartment.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(deleteDepartment.fulfilled, (state, action) => {
        state.list = state.list.filter((d) => d._id !== action.payload);
      });
  },
});

export default departmentSlice.reducer;
