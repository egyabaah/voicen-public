import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthProps, TDownloadQueueItem } from '../../../types/props';
import { forceSignOut, supabase } from '@/src/services/supabase/supabase';
import { User, Session } from '@supabase/supabase-js';
import { database } from '@/src/data/wmdb/database';
import { FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, PDF_VERSION, IS_STORAGE_INITIALIZED_STORAGE_KEY, PDF_VIEWER_VERSION_STORAGE_KEY } from '@/src/components/others/constants';
// import storage from '@/src/data/rnmmkv/storage';
// import { useMMKVObject } from 'react-native-mmkv';
import { hasUnsyncedChanges } from '@nozbe/watermelondb/sync';
import { Alert } from 'react-native';
import { isSyncInProgress } from '@/src/data/wmdb/sync';
import FileService from '@/src/services/io/FileService';
import { router, useNavigation } from 'expo-router';
import storage from '@/src/data/rnmmkv/storage';
import { resetPlayerState } from '@/src/state/redux/player/playerSlice';
import { RootState } from '@/src/state/redux/store';import delay from '@/src/components/utils/delay';
;

// Define the initial state for the auth slice
// const initialState = {
//   user: null,
//   session: null,
//   initialized: false,
//   isLoading: false,
// };
const initialState: AuthProps & { isResettingDatabase: boolean } = {
  user: null,
  session: null,
  initialized: false,
  isLoading: false,
  isResettingDatabase: false,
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
    async (skipSync: boolean = false, { rejectWithValue, dispatch }) => {
        try {
            // 1. First check all conditions
            const idsToBeUploaded: TDownloadQueueItem[] = JSON.parse(storage.getString(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY) ?? '[]');
            // Downloads are not needed here
            // const idsToBeDownloaded: TDownloadQueueItem[] = JSON.parse(storage.getString(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY) ?? '[]');

            const dbUnsynced = await hasUnsyncedChanges({ database });
            // const hasDownloads = (idsToBeDownloaded?.length > 0) || (idsToBeUploaded?.length > 0);
            const hasUploads = idsToBeUploaded?.length > 0;
            // console.log("SKIP SYNC: ", skipSync);
            // console.log(idsToBeUploaded)

            if (!skipSync) {
              // 2. Check sync status
              if (isSyncInProgress()) {
                  await new Promise(resolve => setTimeout(resolve, 1000));
                  if (isSyncInProgress()) {
                      return rejectWithValue({
                          message: "Please wait for sync to complete before signing out"
                      });
                  }
              }
  
              // 3. Check pending operations
              if (hasUploads) {
                  return rejectWithValue({
                      message: "Unable to log you out currently since some local files are yet to be uploaded. Please try again later."
                  });
              }
  
              if (dbUnsynced) {
                  return rejectWithValue({
                      message: "Unable to log you out currently since some of your local changes are yet to be synced to the cloud. Please try again later."
                  });
              }
            }

            // 4. Delete all local files and cache
            try {
              await FileService.clearLocalFiles();
            } catch (error) {
              console.error("SO001:", error);
              throw error;
            }

            // 5. Finally, sign out from Supabase
            const { error } = await supabase.auth.signOut();
            if (error) {
                console.error("Supabase signOut error:", error);
                // Even if Supabase signOut fails, force sign out locally
            }
            try {
              await forceSignOut();
            } catch (error) {
              console.error("SO003:", error);
              throw error;
            }

            // 8. Redirect to login screen
            router.dismissTo({pathname: "/auth", params: {shouldReload: "true"}});
            // location.reload();

            try {
              // 6. Reset database first (while we still have auth)
              dispatch(setIsResettingDatabase(true));
              await database.write(async () => {
                  // console.log("Resetting database...");
                  await database.unsafeResetDatabase();
              });
              dispatch(setIsResettingDatabase(false));
            } catch (error) {
              dispatch(setIsResettingDatabase(false));
              console.log("SO002:", error);
              throw error;
            }

            try {
              // 7. Clear storage
              const storageKeys = storage.getAllKeys();
              for (const key of storageKeys) {
                storage.delete(key);
              }
              storage.set("resetted", '');
            } catch (error) {
              console.error("SO004:", error);
            }
            dispatch(resetPlayerState());

            // storage.set(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, '')
            // storage.set(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, '')
            
            return true;
        } catch (error: any) {
            // If anything fails, try to restore to a known good state
            console.error("SignOut error:", error);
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
    setIsResettingDatabase: (state, action: PayloadAction<boolean>) => {
      state.isResettingDatabase = action.payload;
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

export const { setAuthState, setIsResettingDatabase } = authSlice.actions;
export const selectIsResettingDatabase = (state: RootState) => state.auth.isResettingDatabase;
export default authSlice.reducer;
