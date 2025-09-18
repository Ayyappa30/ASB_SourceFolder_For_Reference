//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

// getCCEventCalendarRequest_Farmer
export const getCCHomeDetailsRequest_Farmer: any = createAsyncThunk(
  'getCCHomeDetailsRequest_Farmer',
  async (
    data: {
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().get(
        `${API_END_POINTS.getCCHomeDetails_Farmer}`,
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
// Slice
interface CCHomeModuleStateFarmer {
  isLoading: boolean;
  ccFarmerDetails: any;
}

const initialState: CCHomeModuleStateFarmer = {
  isLoading: false,
  ccFarmerDetails: null,
};
const ccHomeModuleSliceFarmer = createSlice({
  name: 'ccHomeModuleSliceFarmer',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(
      getCCHomeDetailsRequest_Farmer.fulfilled,
      (state, action) => {
        let dataToStore = action?.payload;
        if (dataToStore?.milestone === 'Milestone_E') {
          dataToStore.participantId =
            dataToStore?.milestone_E_data?.participantId;
            dataToStore.registeredEventsId =
            dataToStore?.milestone_E_data?.registeredEventsId;
            dataToStore.approvedEventId =
            dataToStore?.milestone_E_data?.approvedEventId;
        }
        if (dataToStore?.milestone === 'Milestone_A') {
          dataToStore.participantId =
            dataToStore?.milestone_A_data?.participantId;
            dataToStore.registeredEventsId =
            dataToStore?.milestone_A_data?.registeredEventsId;
            dataToStore.approvedEventId =
            dataToStore?.milestone_A_data?.approvedEventId;
        }
        if (dataToStore?.milestone === 'Milestone_B') {
          dataToStore.participantId =
            dataToStore?.milestone_B_data?.participantId;
            dataToStore.registeredEventsId =
            dataToStore?.milestone_B_data?.registeredEventsId;
            dataToStore.approvedEventId =
            dataToStore?.milestone_B_data?.approvedEventId;
        }
        state.ccFarmerDetails = dataToStore;
        state.isLoading = false;
      },
    );
  },
});

export default ccHomeModuleSliceFarmer.reducer;
