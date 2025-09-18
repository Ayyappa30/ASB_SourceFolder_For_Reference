//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getTvParticipantsJourneyListRequest
export const getTvParticipantsJourneyListRequest: any = createAsyncThunk(
  'getTvParticipantsListRequest',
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
        `${API_END_POINTS.getTvParticipantsJourneyListRequest}=${data?.data?.name}&participantId=${data?.data?.participantId}&farmId=${data?.data?.farmId}&page=${data?.data?.page}&search=${data?.data?.searchValue}&take=10&order=DESC`,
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

// getTvParticipantsIdListRequest
export const getTvParticipantsIdListRequest: any = createAsyncThunk(
  'getTvParticipantsIdListRequest',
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
        `${API_END_POINTS.getTvParticipantsIdListRequest}`,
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

// getTvParticipantNameAndFarmIdWithIdRequest
export const getTvParticipantNameAndFarmIdWithIdRequest: any = createAsyncThunk(
  'getTvParticipantNameAndFarmIdWithIdRequest',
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
        `${API_END_POINTS.getTvParticipantNameAndFarmIdWithIdRequest}${data?.data?.id}`,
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
interface TvFarmerJourneySlice {
  isLoading: boolean;
}

const initialState: TvFarmerJourneySlice = {
  isLoading: false,
};

// Slice
const tvFarmerJourneySlice = createSlice({
  name: 'tvFarmerJourneySlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getTvParticipantsJourneyListRequest
    builder.addCase(getTvParticipantsJourneyListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTvParticipantsJourneyListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTvParticipantsJourneyListRequest.rejected, state => {
      state.isLoading = false;
    });

    //getTvParticipantsIdListRequest
    builder.addCase(getTvParticipantsIdListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTvParticipantsIdListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTvParticipantsIdListRequest.rejected, state => {
      state.isLoading = false;
    });

    //getTvParticipantsIdListRequest
    builder.addCase(getTvParticipantsIdListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTvParticipantsIdListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTvParticipantsIdListRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default tvFarmerJourneySlice.reducer;
