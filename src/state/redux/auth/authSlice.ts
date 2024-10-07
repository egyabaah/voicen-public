import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthProps } from '../../../types/props';
import { forceSignOut, supabase } from '@/src/services/supabase/supabase';
import { User, Session } from '@supabase/supabase-js';
import { database } from '@/src/data/wmdb/database';

// Define the initial state for the auth slice
// const initialState = {
//   user: null,
//   session: null,
//   initialized: false,
//   isLoading: false,
// };
const initialState: AuthProps = {
    user: null,
    session: null,
    initialized: false,
    isLoading: false,
}

// Async thunk for signing in
export const signIn = createAsyncThunk('auth/signIn', async (credentials: { email: string, password: string }) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });
  if (error) throw error;
  const {user, session} = data;
  return { user, session };
});
export const signUp = createAsyncThunk('auth/signUp', async (credentials: { email: string, password: string }) => {
  const { data, error } = await supabase.auth.signUp({
    email: credentials.email,
    password: credentials.password,
  });
  if (error) throw error;
  const {user, session} = data;
  return { user, session };
});

// Async thunk for signing out
export const signOut = createAsyncThunk('auth/signOut', async () => {
    // TODO: Check if there are any unsynced changes, if there are, prompt the user to save or discard changes before signing out
    console.log("SIGNING OUT.............")
    const {error} = await supabase.auth.signOut();
    console.log(error)
    if (error) {
        forceSignOut();
    }
    await database.unsafeResetDatabase();
    console.log("SIGNING OUT.............")
});

// Slice to handle authentication state
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthState: (state, action: PayloadAction<{ user: User | null; session: Session | null }>) => {
      state.user = action.payload.user;
      state.session = action.payload.session;
      state.initialized = true;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signIn.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.session = action.payload.session;
      })
      .addCase(signIn.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.session = null;
      })
      .addCase(signOut.fulfilled, (state) => {
        state.user = null;
        state.session = null;
      });
  },
});

export const { setAuthState } = authSlice.actions;
export default authSlice.reducer;
