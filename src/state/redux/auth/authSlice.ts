import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthProps, TDownloadQueueItem } from '../../../types/props';
import { forceSignOut, supabase } from '@/src/services/supabase/supabase';
import { User, Session } from '@supabase/supabase-js';
import { database } from '@/src/data/wmdb/database';
import { FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY } from '@/src/components/others/constants';
import storage from '@/src/data/rnmmkv/storage';
import { useMMKVObject } from 'react-native-mmkv';
import { hasUnsyncedChanges } from '@nozbe/watermelondb/sync';
import { Alert } from 'react-native';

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
  const { user, session } = data;
  return { user, session };
});
export const signUp = createAsyncThunk('auth/signUp', async (credentials: { email: string, password: string }) => {
  const { data, error } = await supabase.auth.signUp({
    email: credentials.email,
    password: credentials.password,
  });
  if (error) throw error;
  const { user, session } = data;
  return { user, session };
});

// Async thunk for signing out
export const signOut = createAsyncThunk(
    'auth/signOut', 
    async (_, { rejectWithValue }) => {
        try {
            const idsToBeUploaded: TDownloadQueueItem[] = JSON.parse(storage.getString(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY) ?? '[]');
            const idsToBeDownloaded: TDownloadQueueItem[] = JSON.parse(storage.getString(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY) ?? '[]');

            const dbUnsynced = await hasUnsyncedChanges({ database });
            const hasDownloads = (idsToBeDownloaded && idsToBeDownloaded.length > 0) || (idsToBeUploaded && idsToBeUploaded.length > 0);

            if (hasDownloads) {
                return rejectWithValue({
                    message: "Unable to log you out currently since some local files are yet to be uploaded. Please try again later."
                });
            }

            if (dbUnsynced) {
                return rejectWithValue({
                    message: "Unable to log you out currently since some of your local changes are yet to be synced to the cloud. Please try again later."
                });
            }

            const { error } = await supabase.auth.signOut();
            
            if (error) {
                // console.log("FORCING SIGNOUT");
                forceSignOut();
            }
            // ✅ Wrap in a writer to avoid the error
            await database.write(async () => {
              await database.unsafeResetDatabase();
            });
            // await database.unsafeResetDatabase();
            return true; // Successful signout
        } catch (error: any) {
            return rejectWithValue({
                message: error.message || "An unexpected error occurred during sign out"
            });
        }
    }
);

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
      .addCase(signOut.pending, (state) => {
        // state.isLoading = true;
      })
      .addCase(signOut.fulfilled, (state) => {
        state.user = null;
        state.session = null;
        // state.isLoading = false;
      })
      .addCase(signOut.rejected, (state, action) => {
        // state.isLoading = false;
        // Handle rejected state if needed
      });
  },
});

export const { setAuthState } = authSlice.actions;
export default authSlice.reducer;
