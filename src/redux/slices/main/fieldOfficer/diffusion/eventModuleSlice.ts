//redux
import { BASE_API_URL } from '@env';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getEventModuleListRequest
export const getEventModuleListRequest: any = createAsyncThunk(
  'getEventModuleListRequest',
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
        `${API_END_POINTS.getEventModuleListRequest}&take=1000`,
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

// getSurveyListRequest
export const getSurveyListRequest: any = createAsyncThunk(
  'getSurveyListRequest',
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
        `${API_END_POINTS.getSurveyListRequest}`,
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

// getTrainingModeListRequest
export const getTrainingModeListRequest: any = createAsyncThunk(
  'getTrainingModeListRequest',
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

// getParticipantDropdownListRequest
export const getParticipantDropdownListRequest: any = createAsyncThunk(
  'getParticipantDropdownListRequest',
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
        `${API_END_POINTS.getParticipantDropdownListRequest}`,
      );
      console.log('response getParticipantDropdownListRequest', response);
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

// getEventModeListRequest
export const getEventModeListRequest: any = createAsyncThunk(
  'getEventModeListRequest',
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

// createEventRequest
export const createEventRequest: any = createAsyncThunk(
  'createEventRequest',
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
        `${API_END_POINTS.createEventRequest}`,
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

// getScheduledEventListRequest
export const getScheduledEventListRequest: any = createAsyncThunk(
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
        `${API_END_POINTS.getScheduledEventListRequest}?date=${data?.data?.date}&order=DESC&search=${data?.data?.search}&multiSelectStatus=${data?.data?.status}&mode=${data?.data?.eventMode}&page=${data?.data?.page ??1}`,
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

// getEventListRequest
export const getEventListRequest: any = createAsyncThunk(
  'getEventListRequest',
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
        `${API_END_POINTS.getEventListRequest}?search=${data?.data?.search}&status=${data?.data?.status}&category=${data?.data?.category}&page=${data?.data?.page}&take=10&order=DESC`,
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
        `${API_END_POINTS.getLocationListRequest}?order=ASC&search=${data?.data?.search}&page=${data?.data?.page}&take=15`,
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

// getEventDetailsRequest
export const getEventDetailsRequest: any = createAsyncThunk(
  'getEventDetailsRequest',
  async (
    data: {
      data: any;
      date: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().get(
        `${API_END_POINTS.getEventListRequest}/${data?.data}?date=${data?.date}`,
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

// addParticipantRequest
export const addParticipantRequest: any = createAsyncThunk(
  'addParticipantRequest',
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
        `${API_END_POINTS.addParticipantRequest}`,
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

// inviteParticipantRequest
export const inviteParticipantRequest: any = createAsyncThunk(
  'inviteParticipantRequest',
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
        `${API_END_POINTS.inviteParticipantRequest}`,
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

// editEventRequest
export const editEventRequest: any = createAsyncThunk(
  'editEventRequest',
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
        `${API_END_POINTS.editEventRequest}${data?.id}`,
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

// fileUploadRequest
export const fileUploadRequest: any = createAsyncThunk(
  'fileUploadRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit(BASE_API_URL, true).post(
        `${API_END_POINTS.fileUploadRequest}`,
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

export const farmerFileUploadRequest: any = createAsyncThunk(
  'farmerFileUploadRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit(BASE_API_URL, true).get(
        `${API_END_POINTS.farmerFileUploadRequest}/${data?.data?.key}`,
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

// getEventParticipantListRequest
export const getEventParticipantListRequest: any = createAsyncThunk(
  'getEventParticipantListRequest',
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
        `${API_END_POINTS.getEventParticipantListRequest}?order=DESC&search=${data?.data?.search}&page=${data?.data?.page}&take=10&eventId=${data?.data?.id}`,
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

// getParticipantDetailsRequest
export const getParticipantDetailsRequest: any = createAsyncThunk(
  'getParticipantDetailsRequest',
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
        `${API_END_POINTS.getEventParticipantListRequest}/${data?.data}`,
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

// cancelEventRequest
export const cancelEventRequest: any = createAsyncThunk(
  'cancelEventRequest',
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
        `${API_END_POINTS.editEventRequest}${data?.id}`,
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

// getOrganisationListRequest
export const getOrganisationListRequest: any = createAsyncThunk(
  'getOrganisationListRequest',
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
        `${API_END_POINTS.getOrganisationListRequest}`,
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
        `${API_END_POINTS.getCollectionCenterListRequest}`,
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

// addBulkParticipantRequest
export const addBulkParticipantRequest: any = createAsyncThunk(
  'addBulkParticipantRequest',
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
        `${API_END_POINTS.addBulkParticipantRequest}`,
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

// getUpdateEventStatusRequest
export const getUpdateEventStatusRequest: any = createAsyncThunk(
  'getUpdateEventStatusRequest',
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
        `${API_END_POINTS.getUpdateEventStatusRequest}/${data?.id}`,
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

export const UpdateEventPhase: any = createAsyncThunk(
  'UpdateEventPhase',
  async (
    data: {
      id: any;
      eventPhase: string;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.updateEventPhase}?eventId=${data?.id}&eventPhase=${data.eventPhase}`,
      );
      console.log('UpdateEventPhase response', response);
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

// extractICNumberRequest
export const extractICNumberRequest: any = createAsyncThunk(
  'extractICNumberRequest',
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
        `${API_END_POINTS.extractICNumberRequest}`,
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
interface DiffusionEventModuleState {
  isLoading: boolean;
}

const initialState: DiffusionEventModuleState = {
  isLoading: false,
};

// Slice
const diffusionEventModuleSlice = createSlice({
  name: 'diffusionEventModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getEventModuleListRequest
    builder.addCase(getEventModuleListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventModuleListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventModuleListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getSurveyListRequest
    builder.addCase(getSurveyListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getSurveyListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getSurveyListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTrainingModeListRequest
    builder.addCase(getTrainingModeListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingModeListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingModeListRequest.rejected, state => {
      state.isLoading = false;
    });

    //getParticipantDropdownListRequest
    builder.addCase(getParticipantDropdownListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantDropdownListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantDropdownListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getEventModeListRequest
    builder.addCase(getEventModeListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventModeListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventModeListRequest.rejected, state => {
      state.isLoading = false;
    });

    // createEventRequest
    builder.addCase(createEventRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(createEventRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(createEventRequest.rejected, state => {
      state.isLoading = false;
    });

    // getScheduledEventListRequest
    builder.addCase(getScheduledEventListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getScheduledEventListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getScheduledEventListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getEventListRequest
    builder.addCase(getEventListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventListRequest.rejected, state => {
      state.isLoading = false;
    });

    // addParticipantRequest
    builder.addCase(addParticipantRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(addParticipantRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(addParticipantRequest.rejected, state => {
      state.isLoading = false;
    });

    // inviteParticipantRequest
    builder.addCase(inviteParticipantRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(inviteParticipantRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(inviteParticipantRequest.rejected, state => {
      state.isLoading = false;
    });

    // editEventRequest
    builder.addCase(editEventRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(editEventRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(editEventRequest.rejected, state => {
      state.isLoading = false;
    });

    // fileUploadRequest
    builder.addCase(fileUploadRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(fileUploadRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(fileUploadRequest.rejected, state => {
      state.isLoading = false;
    });

    // getEventParticipantListRequest
    builder.addCase(getEventParticipantListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventParticipantListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getEventParticipantListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getParticipantDetailsRequest
    builder.addCase(getParticipantDetailsRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantDetailsRequest.rejected, state => {
      state.isLoading = false;
    });

    // cancelEventRequest
    builder.addCase(cancelEventRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(cancelEventRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(cancelEventRequest.rejected, state => {
      state.isLoading = false;
    });

    // getOrganisationListRequest
    builder.addCase(getOrganisationListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getOrganisationListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getOrganisationListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCollectionCenterListRequest
    builder.addCase(getCollectionCenterListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCollectionCenterListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCollectionCenterListRequest.rejected, state => {
      state.isLoading = false;
    });

    // addBulkParticipantRequest
    builder.addCase(addBulkParticipantRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(addBulkParticipantRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(addBulkParticipantRequest.rejected, state => {
      state.isLoading = false;
    });

    // extractICNumberRequest
    builder.addCase(extractICNumberRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(extractICNumberRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(extractICNumberRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default diffusionEventModuleSlice.reducer;
