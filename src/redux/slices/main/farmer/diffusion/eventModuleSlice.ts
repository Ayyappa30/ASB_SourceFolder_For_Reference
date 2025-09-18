//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getScheduledEventListRequest_farmer
export const getScheduledEventListRequest_farmer: any = createAsyncThunk(
  'getScheduledEventListRequest',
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
        data?.data?.partcipantId
          ? `${API_END_POINTS.getScheduledEventListRequest}?date=${data?.data?.date}&order=DESC&search=${data?.data?.search}&multiSelectStatus=${data?.data?.status}&calenderViewStatus=${data?.data?.calenderViewStatus}&partcipantId=${data?.data?.partcipantId}`
          : `${API_END_POINTS.getScheduledEventListRequest}?date=${data?.data?.date}&partcipantId=&order=DESC&search=${data?.data?.search}&multiSelectStatus=${data?.data?.status}&calenderViewStatus=${data?.data?.calenderViewStatus}&page=${data?.data?.page ??"" }`,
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

// getEventListRequest_farmer
export const getEventListRequest_farmer: any = createAsyncThunk(
  'getEventListRequest_farmer',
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
        `${API_END_POINTS.getEventListRequest_Farmer}?search=${data?.data?.search}&page=${data?.data?.page}&take=10&order=DESC&is_registered=true`,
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


// addParticipantRequest_farmer
export const addParticipantRequest_farmer: any = createAsyncThunk(
  'addParticipantRequest_farmer',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.addParticipantRequest_farmer}/${data?.data?.eventId}`,
        data?.data,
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

// getEventDetailsRequest_farmer
export const getEventDetailsRequest_farmer: any = createAsyncThunk(
  'getEventDetailsRequest_farmer',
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
        `${API_END_POINTS.getEventListRequest}/${data?.data?.eventId}?participantId=${data?.data?.participantId ?? ""}`,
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

// getImageURLRequest_farmer
export const getImageURLRequest_farmer: any = createAsyncThunk(
  'getImageURLRequest_farmer',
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
        `${API_END_POINTS.fileUploadRequest}/${data?.data}`,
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
interface DiffusionFormerEventModuleState {
  isEventLoading: boolean;
}

const initialState: DiffusionFormerEventModuleState = {
  isEventLoading: false,
};

// Slice
const diffusionEventModuleSlice = createSlice({
  name: 'diffusionEventModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getScheduledEventListRequest_farmer
    builder.addCase(getScheduledEventListRequest_farmer.pending, state => {
      state.isEventLoading = false;
    });
    builder.addCase(getScheduledEventListRequest_farmer.fulfilled, state => {
      state.isEventLoading = false;
    });
    builder.addCase(getScheduledEventListRequest_farmer.rejected, state => {
      state.isEventLoading = false;
    });

    // getEventListRequest_farmer
    builder.addCase(getEventListRequest_farmer.pending, state => {
      state.isEventLoading = false;
    });
    builder.addCase(getEventListRequest_farmer.fulfilled, state => {
      state.isEventLoading = false;
    });
    builder.addCase(getEventListRequest_farmer.rejected, state => {
      state.isEventLoading = false;
    });
  
  },
});

// Export actions and reducer

export default diffusionEventModuleSlice.reducer;
