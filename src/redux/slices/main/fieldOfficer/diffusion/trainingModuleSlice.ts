//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// createTrainingModuleRequest
export const createTrainingModuleRequest: any = createAsyncThunk(
  'createTrainingModuleRequest',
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
        `${API_END_POINTS.getTrainingModuleListRequest}`,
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

// getTrainingModuleListRequest
export const getTrainingModuleListRequest: any = createAsyncThunk(
  'getTrainingModuleListRequest',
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
        `${API_END_POINTS.getTrainingModuleListRequest}${data?.data?.searchValue}&order=${data?.data?.order}&page=${data?.data?.page}&take=10`,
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

// updateTrainingModuleRequest
export const updateTrainingModuleRequest: any = createAsyncThunk(
  'updateTrainingModuleRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().patch(
        `${API_END_POINTS.updateTrainingModuleRequest}${data?.data?.id}`,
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

// deleteTrainingModuleRequest
export const deleteTrainingModuleRequest: any = createAsyncThunk(
  'deleteTrainingModuleRequest',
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
        `${API_END_POINTS.deleteTrainingModuleRequest}${data?.data?.id}`,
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

// getTrainingModuleLessonListRequest
export const getTrainingModuleLessonListRequest: any = createAsyncThunk(
  'getTrainingModuleLessonListRequest',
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
        `${API_END_POINTS.getTrainingModuleLessonListRequest}/${data?.data.id}?order=ASC&page=${data?.data?.page}&take=10`,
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

// deleteTrainingModuleLessonRequest
export const deleteTrainingModuleLessonRequest: any = createAsyncThunk(
  'deleteTrainingModuleLessonRequest',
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
        `${API_END_POINTS.deleteTrainingModuleLessonRequest}${data?.data?.id}`,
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

// getTrainingEventListRequest
export const getTrainingEventListRequest: any = createAsyncThunk(
  'getTrainingEventListRequest',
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
        `${API_END_POINTS.getTrainingEventListRequest}?status=${data?.data?.status}&order=DESC&page=1&take=500`,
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

// getTrainingEventParticipantListRequest
export const getTrainingEventParticipantListRequest: any = createAsyncThunk(
  'getTrainingEventParticipantListRequest',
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
        `${API_END_POINTS.getAttentanceParticipantListRequest}/${data?.data?.id}?search=${data?.data?.search}&page=${data?.data?.page}&take=10&order=DESC`,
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

// getTrainingParticipantDropdownListRequest
export const getTrainingParticipantDropdownListRequest: any = createAsyncThunk(
  'getTrainingParticipantDropdownListRequest',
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
        `${API_END_POINTS.getTrainingParticipantDropdownListRequest}`,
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

// addTrainingParticipantRequest
export const addTrainingParticipantRequest: any = createAsyncThunk(
  'addTrainingParticipantRequest',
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
        `${API_END_POINTS.addTrainingParticipantRequest}`,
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

// getTrainingParticipantDetailsRequest
export const getTrainingParticipantDetailsRequest: any = createAsyncThunk(
  'getTrainingParticipantDetailsRequest',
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
        `${API_END_POINTS.getTrainingParticipantDetailsRequest}/${data?.data}`,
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

// createLessonRequest
export const createLessonRequest: any = createAsyncThunk(
  'createLessonRequest',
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
        `${API_END_POINTS.createLessonRequest}`,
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

// getLessonDetailsRequest
export const getLessonDetailsRequest: any = createAsyncThunk(
  'getLessonDetailsRequest',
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
        `${API_END_POINTS.deleteTrainingModuleLessonRequest}${data?.data?.id}?trainingId=${data?.data?.trainingId}`,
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

// getTrainingOrganisationListRequest
export const getTrainingOrganisationListRequest: any = createAsyncThunk(
  'getTrainingOrganisationListRequest',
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
        `${API_END_POINTS.getTrainingOrganisationListRequest}`,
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

// getTrainingCollectionCenterListRequest
export const getTrainingCollectionCenterListRequest: any = createAsyncThunk(
  'getTrainingCollectionCenterListRequest',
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
        `${API_END_POINTS.getTrainingCollectionCenterListRequest}`,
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

// markAttendanceRequest
export const markAttendanceRequest: any = createAsyncThunk(
  'markAttendanceRequest',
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
        `${API_END_POINTS.markAttendanceRequest}`,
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

// getTrainingParticipantsListRequest
export const getTrainingParticipantsListRequest: any = createAsyncThunk(
  'getTrainingParticipantsListRequest',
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
        `${API_END_POINTS.getTrainingEventParticipantListRequest}?eventId=${data?.data?.eventId}&search=${data?.data?.searchValue}&page=${data?.data?.page}&take=10&order=DESC`,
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

// getTrainingStatusRequest
export const getTrainingStatusRequest: any = createAsyncThunk(
  'getTrainingStatusRequest',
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
        `${API_END_POINTS.getTrainingStatusRequest}`,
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

// editLessonRequest
export const editLessonRequest: any = createAsyncThunk(
  'editLessonRequest',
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
        `${API_END_POINTS.editLessonRequest}/${data?.id}`,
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

export const SendSurveysToParticipant: any = createAsyncThunk(
  'SendSurveysToParticipant',
  async (
    data: {
      body: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.sendSurveyToParticipants}`,
        data?.body
      );
      console.log('SendSurveysToParticipant response',response);
      
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      console.log('SendSurveysToParticipant error',error);
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// Define the initial state
interface DiffusionTrainingModuleState {
  isLoading: boolean;
}

const initialState: DiffusionTrainingModuleState = {
  isLoading: false,
};

// Slice
const diffusionTrainingModuleSlice = createSlice({
  name: 'diffusionTrainingModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // createTrainingModuleRequest
    builder.addCase(createTrainingModuleRequest.pending, state => {});
    builder.addCase(createTrainingModuleRequest.fulfilled, state => {});
    builder.addCase(createTrainingModuleRequest.rejected, state => {});

    // getTrainingModuleListRequest
    builder.addCase(getTrainingModuleListRequest.pending, state => {});
    builder.addCase(getTrainingModuleListRequest.fulfilled, state => {});
    builder.addCase(getTrainingModuleListRequest.rejected, state => {});

    // updateTrainingModuleRequest
    builder.addCase(updateTrainingModuleRequest.pending, state => {});
    builder.addCase(updateTrainingModuleRequest.fulfilled, state => {});
    builder.addCase(updateTrainingModuleRequest.rejected, state => {});

    // deleteTrainingModuleRequest
    builder.addCase(deleteTrainingModuleRequest.pending, state => {});
    builder.addCase(deleteTrainingModuleRequest.fulfilled, state => {});
    builder.addCase(deleteTrainingModuleRequest.rejected, state => {});

    // getTrainingModuleLessonListRequest
    builder.addCase(getTrainingModuleLessonListRequest.pending, state => {});
    builder.addCase(getTrainingModuleLessonListRequest.fulfilled, state => {});
    builder.addCase(getTrainingModuleLessonListRequest.rejected, state => {});

    // deleteTrainingModuleLessonRequest
    builder.addCase(deleteTrainingModuleLessonRequest.pending, state => {});
    builder.addCase(deleteTrainingModuleLessonRequest.fulfilled, state => {});
    builder.addCase(deleteTrainingModuleLessonRequest.rejected, state => {});

    // getTrainingEventListRequest
    builder.addCase(getTrainingEventListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingEventListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingEventListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTrainingEventParticipantListRequest
    builder.addCase(getTrainingEventParticipantListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingEventParticipantListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingEventParticipantListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTrainingParticipantDropdownListRequest
    builder.addCase(
      getTrainingParticipantDropdownListRequest.pending,
      state => {
        state.isLoading = false;
      },
    );
    builder.addCase(
      getTrainingParticipantDropdownListRequest.fulfilled,
      state => {
        state.isLoading = false;
      },
    );
    builder.addCase(
      getTrainingParticipantDropdownListRequest.rejected,
      state => {
        state.isLoading = false;
      },
    );

    // addTrainingParticipantRequest
    builder.addCase(addTrainingParticipantRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(addTrainingParticipantRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(addTrainingParticipantRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTrainingParticipantDetailsRequest
    builder.addCase(getTrainingParticipantDetailsRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingParticipantDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingParticipantDetailsRequest.rejected, state => {
      state.isLoading = false;
    });

    // createLessonRequest
    builder.addCase(createLessonRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(createLessonRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(createLessonRequest.rejected, state => {
      state.isLoading = false;
    });

    // getLessonDetailsRequest
    builder.addCase(getLessonDetailsRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(getLessonDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getLessonDetailsRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTrainingOrganisationListRequest
    builder.addCase(getTrainingOrganisationListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingOrganisationListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingOrganisationListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTrainingCollectionCenterListRequest
    builder.addCase(getTrainingCollectionCenterListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingCollectionCenterListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingCollectionCenterListRequest.rejected, state => {
      state.isLoading = false;
    });

    // markAttendanceRequest
    builder.addCase(markAttendanceRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(markAttendanceRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(markAttendanceRequest.rejected, state => {
      state.isLoading = false;
    });

    // getTrainingParticipantsListRequest
    builder.addCase(getTrainingParticipantsListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingParticipantsListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTrainingParticipantsListRequest.rejected, state => {
      state.isLoading = false;
    });

    // editLessonRequest
    builder.addCase(editLessonRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(editLessonRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(editLessonRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default diffusionTrainingModuleSlice.reducer;
