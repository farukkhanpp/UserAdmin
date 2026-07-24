import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "@/global/api/axiosInstance";
import { endpoints } from "@/global/api/endpoints";
import { tokenStorage } from "@/utils/tokenStorage";
import { extractUserId } from "@/utils/extractUserId";
import { extractMessage } from "@/utils/extractMessage";
import {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  ResetLinkPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from "@/types/auth.types";

interface AuthState {
  user: AuthUser | null;
  pendingUserId: string | null; // set after register, used by OTP step
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  pendingUserId: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (payload: RegisterPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post<AuthResponse>(endpoints.register, payload);
      return data;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Registration failed"));
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post<AuthResponse>(endpoints.login, payload);
      const accessToken = data.accessToken || data.data?.accessToken;
      const refreshToken = data.refreshToken || data.data?.refreshToken;
      const user = data.user || data.data?.user;
      const userId = extractUserId(data);
      if (accessToken) {
        tokenStorage.setTokens(accessToken, refreshToken, user?.role, userId);
      }
      return { ...data, user };
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Invalid email or password"));
    }
  }
);

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async (payload: VerifyOtpPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post<AuthResponse>(endpoints.verifyOtp, payload);
      return data;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "OTP verification failed"));
    }
  }
);

export const requestResetLink = createAsyncThunk(
  "auth/requestResetLink",
  async (payload: ResetLinkPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(endpoints.resetLink, payload);
      return data;
    } catch (err: any) {
      // Some backends expect the email as a query param instead of a JSON
      // body for this route — if the standard shape 500s, retry that way
      // before surfacing an error to the person.
      try {
        const { data } = await axiosInstance.post(endpoints.resetLink, undefined, {
          params: payload,
        });
        return data;
      } catch (err2) {
        return rejectWithValue(extractMessage(err2, "Could not send reset link"));
      }
    }
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (
    { id, token, payload }: { id: string; token: string; payload: ResetPasswordPayload },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axiosInstance.post(endpoints.resetPassword(id, token), payload);
      return data;
    } catch (err: any) {
      // Some backends don't use dynamic URL segments for this route at all —
      // they expect a flat POST to "reset-password" with id/token in the
      // body instead. If the URL-based attempt fails, try that shape too
      // before giving up.
      try {
        const { data } = await axiosInstance.post("reset-password", {
          ...payload,
          id,
          userId: id,
          token,
        });
        return data;
      } catch (err2) {
        return rejectWithValue(extractMessage(err2, "Could not reset password"));
      }
    }
  }
);

export const fetchUserDashboard = createAsyncThunk(
  "auth/fetchUserDashboard",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(endpoints.userDashboard);
      const profile = (data?.data || data) as AuthUser;
      if (profile?._id) {
        tokenStorage.setUserId(profile._id);
      }
      return profile;
    } catch (err) {
      return rejectWithValue(extractMessage(err, "Could not load dashboard"));
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async (_, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.post(endpoints.logout);
    return data;
  } catch (err) {
    // Even if the server call fails, we still clear the local session
    return rejectWithValue(extractMessage(err, "Logout failed"));
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    setPendingUserId(state, action: PayloadAction<string | null>) {
      state.pendingUserId = action.payload;
    },
    hydrateFromCookies(state) {
      state.isAuthenticated = Boolean(tokenStorage.getAccessToken());
    },
    resetAuthState(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.pendingUserId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingUserId = extractUserId(action.payload) || null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: any) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user || null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // otp
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state) => {
        state.loading = false;
        state.pendingUserId = null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // reset link
      .addCase(requestResetLink.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(requestResetLink.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(requestResetLink.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // reset password
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // dashboard
      .addCase(fetchUserDashboard.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(fetchUserDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearAuthError, setPendingUserId, hydrateFromCookies, resetAuthState } =
  authSlice.actions;
export default authSlice.reducer;
