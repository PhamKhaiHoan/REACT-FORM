import { createSlice, createSelector } from "@reduxjs/toolkit";

// Student shape: { maSV: string, hoTen: string, soDienThoai: string, email: string }
const initialState = {
  students: [],
  searchQuery: "",
  editingId: null, // maSV of the student being edited
};

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    addStudent: (state, { payload }) => {
      // Guard against duplicate maSV
      const exists = state.students.some((s) => s.maSV === payload.maSV);
      if (!exists) {
        state.students.push(payload);
      }
    },
    updateStudent: (state, { payload }) => {
      const idx = state.students.findIndex((s) => s.maSV === payload.maSV);
      if (idx !== -1) {
        state.students[idx] = payload;
      }
    },
    deleteStudent: (state, { payload }) => {
      state.students = state.students.filter((s) => s.maSV !== payload);
      if (state.editingId === payload) state.editingId = null;
    },
    setSearchQuery: (state, { payload }) => {
      state.searchQuery = payload;
    },
    setEditingId: (state, { payload }) => {
      state.editingId = payload;
    },
    clearAll: (state) => {
      state.students = [];
      state.searchQuery = "";
      state.editingId = null;
    },
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  setSearchQuery,
  setEditingId,
  clearAll,
} = studentSlice.actions;

export default studentSlice.reducer;

// Selectors
export const selectStudents = (state) => state.student.students;
export const selectSearchQuery = (state) => state.student.searchQuery;
export const selectEditingId = (state) => state.student.editingId;

export const selectEditingStudent = createSelector(
  [selectStudents, selectEditingId],
  (students, id) => students.find((s) => s.maSV === id) || null
);

export const selectFilteredStudents = createSelector(
  [selectStudents, selectSearchQuery],
  (students, query) => {
    if (!query) return students;
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      return (
        s.maSV.toLowerCase().includes(q) ||
        s.hoTen.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.soDienThoai.toLowerCase().includes(q)
      );
    });
  }
);
