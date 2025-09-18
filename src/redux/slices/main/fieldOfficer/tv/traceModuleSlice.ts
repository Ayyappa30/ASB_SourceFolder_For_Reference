//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getAwaitingToTraceListRequest
export const getAwaitingToTraceListRequest: any = createAsyncThunk(
  'getAwaitingToTraceListRequest',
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
        `${API_END_POINTS.getAwaitingToTraceListRequest}?search=${data?.data?.search}&collectionCenter=${data?.data?.collectionCenter}&location=${data?.data?.location}&typesOfParticipant=${data?.data?.typesOfParticipant}&page=${data?.data?.page}&take=10&order=ASC`,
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

// verifyTraceRequest
export const verifyTraceRequest: any = createAsyncThunk(
  'verifyTraceRequest',
  async (
    data: {
      data: any;
      id: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().patch(
        `${API_END_POINTS.getAwaitingToTraceListRequest}/${data?.id}`,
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

// getCollectionCenterListRequest
export const getCollectionCenterListRequest: any = createAsyncThunk(
  'getCollectionCenterListRequest',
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
        `${API_END_POINTS.getCollectionCenterListRequest}?order=ASC&page=1&take=1000`,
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

// getRoleListRequest
export const getRoleListRequest: any = createAsyncThunk(
  'getRoleListRequest',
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
        `${API_END_POINTS.getDropdownValues}${data?.data?.type}`,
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

// getLocationListRequest
export const getLocationListRequest: any = createAsyncThunk(
  'getLocationListRequest',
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
        `${API_END_POINTS.getLocationListRequest}?order=ASC&&page=1&take=1000`,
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

// getTraceParticipantListRequest
export const getTraceParticipantListRequest: any = createAsyncThunk(
  'getTraceParticipantListRequest',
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
        `${API_END_POINTS.getTraceParticipantListRequest}?search=${data?.data?.search}&page=${data?.data?.page}&take=10&order=DESC`,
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

// awaitingToTraceAddParticipantRequest
export const awaitingToTraceAddParticipantRequest: any = createAsyncThunk(
  'awaitingToTraceAddParticipantRequest',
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
        `${API_END_POINTS.awaitingToTraceAddParticipantRequest}`,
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

// getTraceToPlantationListRequest
export const getTraceToPlantationListRequest: any = createAsyncThunk(
  'getTraceToPlantationListRequest',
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
        `${API_END_POINTS.getTraceToPlantationListRequest}?search=${data?.data?.search}&collectionCenter=${data?.data?.collectionCenter}&location=${data?.data?.location}&typesOfParticipant=${data?.data?.typesOfParticipant}&page=${data?.data?.page}&take=10&order=DESC`,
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

// getTraceToVerifyListRequest
export const getTraceToVerifyListRequest: any = createAsyncThunk(
  'getTraceToVerifyListRequest',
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
        `${API_END_POINTS.getTraceToVerifyListRequest}?page=${data?.data?.page}&take=10&order=ASC`,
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

// updateMpobMspoRequest
export const updateMpobMspoRequest: any = createAsyncThunk(
  'updateMpobMspoRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().put(
        `${API_END_POINTS.updateMpobMspoRequest}${data?.data?.id}`,
        data?.data?.bodyData,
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
interface TvTraceModuleSlice {
  isLoading: boolean;
}

const initialState: TvTraceModuleSlice = {
  isLoading: false,
};

// Slice
const tvTraceModuleSlice = createSlice({
  name: 'tvTraceModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getAwaitingToTraceListRequest
    builder.addCase(getAwaitingToTraceListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getAwaitingToTraceListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getAwaitingToTraceListRequest.rejected, state => {
      state.isLoading = false;
    });

    // verifyTraceRequest
    builder.addCase(verifyTraceRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(verifyTraceRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(verifyTraceRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTraceParticipantListRequest
    builder.addCase(getTraceParticipantListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTraceParticipantListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTraceParticipantListRequest.rejected, state => {
      state.isLoading = false;
    });

    // awaitingToTraceAddParticipantRequest
    builder.addCase(awaitingToTraceAddParticipantRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(awaitingToTraceAddParticipantRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(awaitingToTraceAddParticipantRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTraceToPlantationListRequest
    builder.addCase(getTraceToPlantationListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTraceToPlantationListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTraceToPlantationListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTraceToVerifyListRequest
    builder.addCase(getTraceToVerifyListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTraceToVerifyListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTraceToVerifyListRequest.rejected, state => {
      state.isLoading = false;
    });

    //updateMpobMspoRequest
    builder.addCase(updateMpobMspoRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(updateMpobMspoRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(updateMpobMspoRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default tvTraceModuleSlice.reducer;
