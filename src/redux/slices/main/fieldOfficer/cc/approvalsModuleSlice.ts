//redux
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import {API_END_POINTS} from '../../../../../apiServices/apiEndpoint';

//Api calls
// getCCEventRegistrationListRequest
export const getCCEventRegistrationListRequest: any = createAsyncThunk(
  'getCCEventRegistrationListRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().get(
        `${API_END_POINTS.getCCEventRegistrationListRequest}?statusFilter=${data?.data?.status}&page=${data?.data?.page}&take=10&order=DESC`,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// getCCTrainingCompletionListRequest
export const getCCTrainingCompletionListRequest: any = createAsyncThunk(
  'getCCTrainingCompletionListRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().get(
        `${API_END_POINTS.getCCTrainingCompletionListRequest}?statusFilter=${data?.data?.status}&page=${data?.data?.page}&take=10&order=DESC`,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// Define the initial state
interface CCApprovalsModuleState {
  isLoading: boolean;
}

const initialState: CCApprovalsModuleState = {
  isLoading: false,
};

// Slice
const ccApprovalsModuleSlice = createSlice({
  name: 'ccApprovalsModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getCCEventRegistrationListRequest
    builder.addCase(getCCEventRegistrationListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventRegistrationListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventRegistrationListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCTrainingCompletionListRequest
    builder.addCase(getCCTrainingCompletionListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingCompletionListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingCompletionListRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

export default ccApprovalsModuleSlice.reducer;
