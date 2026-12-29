import { configureStore } from "@reduxjs/toolkit";
import isSidebarOpenReducer from "../features/isSidebarOpen/isSidebarOpenSlice";
import mainMenuCollapsed from "../features/mainMenuCollapsed/mainMenuCollapsed";
import otherMenuCollapsed from "../features/otherMenuCollapsed/otherMenuCollapsedSlice";
import authJwtToken from "../features/authJwtToken/authJwtTokenSlice";
import jobId from "../features/jobId/jobId";
import jobDetails from "../features/jobDetails/jobDetails";
import showJobCreateForm from "../features/showJobCreateForm/showJobCreateForm";
import showJobUpdateForm from "../features/showJobUpdateForm/showJobUpdateForm";
import showJobApplicantsSlice from "../features/showJobApplicants/showJobApplicantsSlice";
import showCreateCompanyForm from "../features/showCreateCompanyForm/showCreateCompanyFormSlice";
import showEditSkills from "../features/showEditSkils/showEditSkillsSlice";
import jobPageNumberSlice from "../features/jobPageNumber/jobPageNumberSlice"
import showAddSkillsFormSlice  from "../features/showAddSkillsForm/showAddSkillsFormSlice";
import showAddLocationFormSlice from "../features/showAddLocationForm/showAddLocationFormSlice";
import setLoginRequiredDialogBox from "../features/loginRequiredDialogBox/loginRequiredDialogBoxSlice";
import showAddTitleForm from "@/workr/features/showAddTitleForm/showAddTitleFormSlice";
import showAllCandidates from "@/workr/features/showAllCandidates/showAllCandidatesSlice"
import  showSearchCandidatesSlice  from "@/workr/features/showSearchCandidates/showSearchCandidates";
import  showSearchCandidatesByNameSlice from "@/workr/features/showSearchCandidates/showSearchCandidatesByName";
import  showSearchCandidatesByEmailSlice from "@/workr/features/showSearchCandidates/showSearchCandidatesByEmail";
import  showAddRolesFormSlice  from "@/workr/features/showAddRolesForm/showAddRolesFormSlice";
import sidebarCollapsed from "@/workr/features/sidebarCollapsed/sidebarCollapsedSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
    isSidebarOpen: isSidebarOpenReducer,
    mainMenuCollapsed: mainMenuCollapsed,
    otherMenuCollapsed: otherMenuCollapsed,
    authJwtToken: authJwtToken,
    jobId: jobId,
    jobDetails: jobDetails,
    showJobCreateForm: showJobCreateForm,
    showJobUpdateForm: showJobUpdateForm,
    showJobApplicants: showJobApplicantsSlice,
    showCreateCompanyForm: showCreateCompanyForm,
    showEditSkills: showEditSkills,
    jobPageNumber: jobPageNumberSlice,
    showAddSkillsForm: showAddSkillsFormSlice,
    showAddLocationForm: showAddLocationFormSlice,
    setLoginRequiredDialogBox: setLoginRequiredDialogBox,
    showAddTitleForm: showAddTitleForm,
    showAllCandidates: showAllCandidates,
    showSearchCandidates: showSearchCandidatesSlice,
    showSearchCandidatesByName: showSearchCandidatesByNameSlice,
    showSearchCandidatesByEmail: showSearchCandidatesByEmailSlice,
    showAddRolesForm: showAddRolesFormSlice,
    sidebarCollapsed: sidebarCollapsed,
  },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ["showEditSkills/setShowEditSkillsPayload"],
          ignoredPaths: [
            "showEditSkills.setValue",
            "showEditSkills.handleSkillAdd",
            "showEditSkills.handleSkillDelete",
          ],
        },
      }),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
