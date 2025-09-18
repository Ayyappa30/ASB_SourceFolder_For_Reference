//redux
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import {API_END_POINTS} from '../../../../../apiServices/apiEndpoint';

//Api calls
// getCCEventCalendarRequest_Farmer
export const getCCEventCalendarRequest_Farmer: any = createAsyncThunk(
  'getCCEventCalendarRequest_Farmer',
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
        data?.data?.participantId
          ? `${API_END_POINTS.getCCEventCalendarRequest_Farmer}?year=${data?.data?.year}&month=${data?.data?.month}&eventType=${data?.data?.eventType}&participantId=${data?.data?.participantId}`
          : `${API_END_POINTS.getCCEventCalendarRequest_Farmer}?year=${data?.data?.year}&month=${data?.data?.month}&eventType=${data?.data?.eventType}`,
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

// getCCEventListByDateRequest_Farmer
export const getCCEventListByDateRequest_Farmer: any = createAsyncThunk(
  'getCCEventListByDateRequest_Farmer',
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
        data?.data?.participantId
          ? `${API_END_POINTS.getCCEventListByDateRequest_Farmer}?date=${data?.data?.date}&search=${data?.data?.search}&status=${data?.data?.status}&eventType=${data?.data?.eventType}&participantId=${data?.data?.participantId}`
          : `${API_END_POINTS.getCCEventListByDateRequest_Farmer}?date=${data?.data?.date}&search=${data?.data?.search}&status=${data?.data?.status}&eventType=${data?.data?.eventType}`,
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

// getCCEventListRequest_Farmer
export const getCCEventListRequest_Farmer: any = createAsyncThunk(
  'getCCEventListRequest_Farmer',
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
        data?.data?.participantId
          ? `${API_END_POINTS.getCCEventListRequest_Farmer}?search=${data?.data?.search}&status=${data?.data?.status}&page=${data?.data?.page}&eventType=${data?.data?.eventType}&participantId=${data?.data?.participantId}&take=10&order=DESC`
          : `${API_END_POINTS.getCCEventListRequest_Farmer}?search=${data?.data?.search}&status=${data?.data?.status}&page=${data?.data?.page}&eventType=${data?.data?.eventType}&take=10&order=DESC`,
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

// getCCEventDetailsRequest_Farmer
export const getCCEventDetailsRequest_Farmer: any = createAsyncThunk(
  'getCCEventDetailsRequest_Farmer',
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
        `${API_END_POINTS.getCCEventListRequest_Farmer}/${data?.data}`,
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

// ccRegisterEventRequest_Farmer
export const ccRegisterEventRequest_Farmer: any = createAsyncThunk(
  'ccRegisterEventRequest_Farmer',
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
        `${API_END_POINTS.ccRegisterEventRequest_Farmer}`,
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

// Define the initial state
interface CCEventModuleStateFarmer {
  isLoading: boolean;
}

const initialState: CCEventModuleStateFarmer = {
  isLoading: false,
};

// Slice
const ccEventModuleSliceFarmer = createSlice({
  name: 'ccEventModuleSliceFarmer',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getCCEventCalendarRequest_Farmer
    builder.addCase(getCCEventCalendarRequest_Farmer.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventCalendarRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventCalendarRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });

    // getCCEventListByDateRequest_Farmer
    builder.addCase(getCCEventListByDateRequest_Farmer.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListByDateRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListByDateRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });

    // getCCEventListRequest_Farmer
    builder.addCase(getCCEventListRequest_Farmer.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });

    // getCCEventDetailsRequest_Farmer
    builder.addCase(getCCEventDetailsRequest_Farmer.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventDetailsRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventDetailsRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });

    // ccRegisterEventRequest_Farmer
    builder.addCase(ccRegisterEventRequest_Farmer.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(ccRegisterEventRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(ccRegisterEventRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });
  },
});

export default ccEventModuleSliceFarmer.reducer;
