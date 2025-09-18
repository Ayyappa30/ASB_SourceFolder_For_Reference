//redux
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import {API_END_POINTS} from '../../../../../apiServices/apiEndpoint';
import {generateQuery} from '../../../../../utility/common';

//Api calls
// getCCEventModuleListRequest
export const getCCEventModuleListRequest: any = createAsyncThunk(
  'getCCEventModuleListRequest',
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
        `${API_END_POINTS.getCCEventModuleListRequest}&take=1000`,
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

// createCCEventRequest
export const createCCEventRequest: any = createAsyncThunk(
  'createCCEventRequest',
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
        `${API_END_POINTS.createCCEventRequest}`,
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

// editCCEventRequest
export const editCCEventRequest: any = createAsyncThunk(
  'editCCEventRequest',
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
        `${API_END_POINTS.editCCEventRequest}${data?.id}`,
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

// getCCEventListRequest
export const getCCEventListRequest: any = createAsyncThunk(
  'getCCEventListRequest',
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
        `${API_END_POINTS.createCCEventRequest}?search=${data?.data?.search}&status=${data?.data?.status}&page=${data?.data?.page}&take=10&order=DESC`,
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

// cc calendar event get api
export const getCCEventCalendarRequest: any = createAsyncThunk(
  'getCCEventCalendarRequest',
  async (
    data: {
      query: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      let query = '';
      if (Object.keys(data?.query)?.length !== 0) {
        query = generateQuery(data?.query);
      }
      const response: any = await APIKit().get(
        `${API_END_POINTS.getCalendarCCEvent}?${query}`,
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

// getCCEventListByDateRequest
export const getCCEventListByDateRequest: any = createAsyncThunk(
  'getCCEventListByDateRequest',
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
        `${API_END_POINTS.getCCEventListByDateRequest}?date=${data?.data?.date}&search=${data?.data?.search}&status=${data?.data?.status}&eventMode=${data?.data?.eventMode}`,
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

// getCCEventDetailsRequest
export const getCCEventDetailsRequest: any = createAsyncThunk(
  'getCCEventDetailsRequest',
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
        `${API_END_POINTS.createCCEventRequest}/${data?.data}`,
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

// getCCEventParticipantListRequest
export const getCCEventParticipantListRequest: any = createAsyncThunk(
  'getCCEventParticipantListRequest',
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
        `${API_END_POINTS.getCCEventParticipantListRequest}?order=DESC&search=${data?.data?.search}&page=${data?.data?.page}&take=10&eventId=${data?.data?.id}`,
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

// getUpdateCCEventStatusRequest
export const getUpdateCCEventStatusRequest: any = createAsyncThunk(
  'getUpdateCCEventStatusRequest',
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
        `${API_END_POINTS.createCCEventRequest}/${data?.id}`,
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

// getCCInviteParticipantListRequest
export const getCCInviteParticipantListRequest: any = createAsyncThunk(
  'getCCInviteParticipantListRequest',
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
        `${API_END_POINTS.getCCInviteParticipantListRequest}?order=DESC&eventId=${data?.data?.eventId}&search=${data?.data?.search}&page=${data?.data?.page}&take=10`,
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

// ccinviteParticipantRequest
export const ccinviteParticipantRequest: any = createAsyncThunk(
  'ccinviteParticipantRequest',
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
        `${API_END_POINTS.ccinviteParticipantRequest}`,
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

// getCCParticipantDetailsRequest
export const getCCParticipantDetailsRequest: any = createAsyncThunk(
  'getCCParticipantDetailsRequest',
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
        `${API_END_POINTS.getCCParticipantDetailsRequest}?id=${data?.data?.id}&eventId=${data?.data?.eventId}`,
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

// ccmarkAttendanceRequest
export const ccmarkAttendanceRequest: any = createAsyncThunk(
  'ccmarkAttendanceRequest',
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
        `${API_END_POINTS.ccmarkAttendanceRequest}`,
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
interface CCEventModuleState {
  isLoading: boolean;
}

const initialState: CCEventModuleState = {
  isLoading: false,
};

// Slice
const ccEventModuleSlice = createSlice({
  name: 'ccEventModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getCCEventModuleListRequest
    builder.addCase(getCCEventModuleListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventModuleListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventModuleListRequest.rejected, state => {
      state.isLoading = false;
    });

    // createCCEventRequest
    builder.addCase(createCCEventRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(createCCEventRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(createCCEventRequest.rejected, state => {
      state.isLoading = false;
    });

    // editCCEventRequest
    builder.addCase(editCCEventRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(editCCEventRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(editCCEventRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCEventListRequest
    builder.addCase(getCCEventListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCEventListByDateRequest
    builder.addCase(getCCEventListByDateRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListByDateRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventListByDateRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCEventDetailsRequest
    builder.addCase(getCCEventDetailsRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventDetailsRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCEventParticipantListRequest
    builder.addCase(getCCEventParticipantListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventParticipantListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCEventParticipantListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getUpdateCCEventStatusRequest
    builder.addCase(getUpdateCCEventStatusRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(getUpdateCCEventStatusRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getUpdateCCEventStatusRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCInviteParticipantListRequest
    builder.addCase(getCCInviteParticipantListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCInviteParticipantListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCInviteParticipantListRequest.rejected, state => {
      state.isLoading = false;
    });

    // ccinviteParticipantRequest
    builder.addCase(ccinviteParticipantRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(ccinviteParticipantRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(ccinviteParticipantRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCParticipantDetailsRequest
    builder.addCase(getCCParticipantDetailsRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCParticipantDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCParticipantDetailsRequest.rejected, state => {
      state.isLoading = false;
    });

    // ccmarkAttendanceRequest
    builder.addCase(ccmarkAttendanceRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(ccmarkAttendanceRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(ccmarkAttendanceRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

export default ccEventModuleSlice.reducer;
