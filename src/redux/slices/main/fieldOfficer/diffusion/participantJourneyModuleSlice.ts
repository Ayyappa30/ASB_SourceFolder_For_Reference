//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getParticipantsJourneyListRequest
export const getParticipantsJourneyListRequest: any = createAsyncThunk(
  'getParticipantsJourneyListRequest',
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
        `${API_END_POINTS.getParticipantsJourneyListRequest}/${data?.data?.id}?&search=${data?.data?.search}&page=${data?.data?.page}&take=10&order=DESC`,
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

// getParticipantJourneyEventListRequest
export const getParticipantJourneyEventListRequest: any = createAsyncThunk(
  'getParticipantJourneyEventListRequest',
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
        `${API_END_POINTS.getParticipantJourneyEventListRequest}?order=DESC&take=200`,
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
interface DiffusionParticipantJourneyModuleState {
  isLoading: boolean;
}

const initialState: DiffusionParticipantJourneyModuleState = {
  isLoading: false,
};

// Slice
const diffusionParticipantJourneyModuleSlice = createSlice({
  name: 'diffusionParticipantJourneyModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getParticipantsJourneyListRequest
    builder.addCase(getParticipantsJourneyListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantsJourneyListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantsJourneyListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getParticipantJourneyEventListRequest
    builder.addCase(getParticipantJourneyEventListRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(getParticipantJourneyEventListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantJourneyEventListRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default diffusionParticipantJourneyModuleSlice.reducer;
