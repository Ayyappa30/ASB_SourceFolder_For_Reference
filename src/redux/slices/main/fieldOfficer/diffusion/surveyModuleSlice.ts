//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getSurveyEventListRequest
export const getSurveyEventListRequest: any = createAsyncThunk(
  'getSurveyEventListRequest',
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
        `${API_END_POINTS.getSurveyEventListRequest}?search=${data?.data?.search}&order=DESC&take=1000`,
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

// getAllSurveyListRequest
export const getAllSurveyListRequest: any = createAsyncThunk(
  'getAllSurveyListRequest',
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
        `${API_END_POINTS.getAllSurveyListRequest}`,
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

// createSurveyRequest
export const createSurveyRequest: any = createAsyncThunk(
  'createSurveyRequest',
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
        `${API_END_POINTS.createSurveyRequest}`,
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

// getSurveyRequest
export const getSurveyRequest: any = createAsyncThunk(
  'getSurveyRequest',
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
        `${API_END_POINTS.createSurveyRequest}/${data?.data?.id}`,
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

// updateSurveyRequest
export const updateSurveyRequest: any = createAsyncThunk(
  'updateSurveyRequest',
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
        `${API_END_POINTS.updateSurveyRequest}/${data?.id}`,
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

// getEventSurveyListRequest
export const getEventSurveyListRequest: any = createAsyncThunk(
  'getEventSurveyListRequest',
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
        `${API_END_POINTS.getEventSurveyListRequest}/${data?.data?.id}`,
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

// getSurveyParticipantListRequest
export const getSurveyParticipantListRequest: any = createAsyncThunk(
  'getSurveyParticipantListRequest',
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
        `${API_END_POINTS.getSurveyParticipantListRequest}?eventId=${data?.data?.id}&search=${data?.data?.search}&page=${data?.data?.page}&take=10&order=DESC`,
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

// sendSurveyRequest
export const sendSurveyRequest: any = createAsyncThunk(
  'sendSurveyRequest',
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
        `${API_END_POINTS.sendSurveyRequest}`,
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

// deleteSurveyRequest
export const deleteSurveyRequest: any = createAsyncThunk(
  'deleteSurveyRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().delete(
        `${API_END_POINTS.createSurveyRequest}/${data?.data?.id}`,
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

// submitSurveyRequest
export const submitSurveyRequest: any = createAsyncThunk(
  'submitSurveyRequest',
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
        `${API_END_POINTS.submitSurveyRequest}`,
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
export const getParticipantbyEventIDRequest: any = createAsyncThunk(
  'getParticipantbyEventIDRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      // {surveyId: downloadSurveyType.toString(), eventId: id}
      const response: any = await APIKit().get(
        `${API_END_POINTS.getParticipantbyEventID}?eventId=${data?.data?.eventId}&order=DESC&isRegistered=true&take=1000`,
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

export const getDownloadSurveyRequest: any = createAsyncThunk(
  'getDownloadSurveyRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      // {surveyId: downloadSurveyType.toString(), eventId: id}
      const response: any = await APIKit().get(
        `${API_END_POINTS.getDownloadSurveyRequest}/${data?.data?.eventId}?surveyId=${data?.data?.surveyId}&format=csv`,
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

// submitConsentSurveyRequest
export const submitConsentSurveyRequest: any = createAsyncThunk(
  'submitConsentSurveyRequest',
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
        `${API_END_POINTS.submitConsentSurveyRequest}`,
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
interface DiffusionSurveyModuleState {
  isLoading: boolean;
}

const initialState: DiffusionSurveyModuleState = {
  isLoading: false,
};

// Slice
const diffusionSurveyModuleSlice = createSlice({
  name: 'diffusionSurveyModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getSurveyEventListRequest
    builder.addCase(getSurveyEventListRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(getSurveyEventListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getSurveyEventListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getAllSurveyListRequest
    builder.addCase(getAllSurveyListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getAllSurveyListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getAllSurveyListRequest.rejected, state => {
      state.isLoading = false;
    });

    // createSurveyRequest
    builder.addCase(createSurveyRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(createSurveyRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(createSurveyRequest.rejected, state => {
      state.isLoading = false;
    });

    // getSurveyRequest
    builder.addCase(getSurveyRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(getSurveyRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getSurveyRequest.rejected, state => {
      state.isLoading = false;
    });

    // updateSurveyRequest
    builder.addCase(updateSurveyRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(updateSurveyRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(updateSurveyRequest.rejected, state => {
      state.isLoading = false;
    });

    // getEventSurveyListRequest
    builder.addCase(getEventSurveyListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventSurveyListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventSurveyListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getSurveyParticipantListRequest
    builder.addCase(getSurveyParticipantListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getSurveyParticipantListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getSurveyParticipantListRequest.rejected, state => {
      state.isLoading = false;
    });

    // sendSurveyRequest
    builder.addCase(sendSurveyRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(sendSurveyRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(sendSurveyRequest.rejected, state => {
      state.isLoading = false;
    });

    // deleteSurveyRequest
    builder.addCase(deleteSurveyRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(deleteSurveyRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(deleteSurveyRequest.rejected, state => {
      state.isLoading = false;
    });

    // submitSurveyRequest
    builder.addCase(submitSurveyRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(submitSurveyRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(submitSurveyRequest.rejected, state => {
      state.isLoading = false;
    });

     // submitConsentSurveyRequest
     builder.addCase(submitConsentSurveyRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(submitConsentSurveyRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(submitConsentSurveyRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default diffusionSurveyModuleSlice.reducer;
