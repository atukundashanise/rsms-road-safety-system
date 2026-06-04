import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authAPI } from '../../services/api';

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await authAPI.login(credentials);
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { detail: 'Login failed' });
  }
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try {
    const refresh = localStorage.getItem('refresh_token');
    await authAPI.logout({ refresh });
  } finally { localStorage.clear(); }
});

export const loadUser = createAsyncThunk('auth/loadUser', async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('No token');
    const { data } = await authAPI.profile();
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, isAuthenticated: false, loading: false, error: null },
  reducers: { clearError: s => { s.error = null; } },
  extraReducers: b => {
    b.addCase(loginUser.pending, s => { s.loading = true; s.error = null; })
     .addCase(loginUser.fulfilled, (s, a) => { s.loading = false; s.isAuthenticated = true; })
     .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
     .addCase(logoutUser.fulfilled, s => { s.user = null; s.isAuthenticated = false; })
     .addCase(loadUser.fulfilled, (s, a) => { s.user = a.payload; s.isAuthenticated = true; })
     .addCase(loadUser.rejected, s => { s.isAuthenticated = false; s.user = null; });
  }
});
export const { clearError } = authSlice.actions;
export default authSlice.reducer;
