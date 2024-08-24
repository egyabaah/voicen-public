import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { supabase } from '../../../components/lib/supabase';
import { AuthProps } from '../../../types/props';
// Async thunk to handle user sign-out
export const signOut = createAsyncThunk('auth/signOut', async () => {
    await supabase.auth.signOut();
});

const initialState: AuthProps = {
    user: null,
    session: null,
    initialized: false,
}

// Slice to handle authentication state
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAuthState: (state, action: PayloadAction<AuthProps>) => {
            state.user = action.payload.user;
            state.session = action.payload.session;
            state.initialized = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(signOut.fulfilled, (state) => {
                state.user = null;
                state.session = null;
            });
    },
});

export const { setAuthState } = authSlice.actions;
export default authSlice.reducer;