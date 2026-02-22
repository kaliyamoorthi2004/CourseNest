export const initialState = {
  subjects: [],
  courses: [],
  batches: [],
  students: []
};

function reducer(state, action) {
  switch (action.type) {
    // subject actions
    case 'ADD_SUBJECT':
      return { ...state, subjects: [...state.subjects, action.payload] };
    case 'UPDATE_SUBJECT':
      return {
        ...state,
        subjects: state.subjects.map((s) =>
          s.id === action.payload.id ? { ...s, ...action.payload } : s
        )
      };
    case 'DELETE_SUBJECT':
      return {
        ...state,
        subjects: state.subjects.filter((s) => s.id !== action.payload)
      };

    // course actions
    case 'ADD_COURSE':
      return { ...state, courses: [...state.courses, action.payload] };
    case 'UPDATE_COURSE':
      return {
        ...state,
        courses: state.courses.map((c) =>
          c.id === action.payload.id ? { ...c, ...action.payload } : c
        )
      };
    case 'DELETE_COURSE':
      return {
        ...state,
        courses: state.courses.filter((c) => c.id !== action.payload)
      };

    // batch actions
    case 'ADD_BATCH':
      return { ...state, batches: [...state.batches, action.payload] };
    case 'UPDATE_BATCH':
      return {
        ...state,
        batches: state.batches.map((b) =>
          b.id === action.payload.id ? { ...b, ...action.payload } : b
        )
      };
    case 'DELETE_BATCH':
      return {
        ...state,
        batches: state.batches.filter((b) => b.id !== action.payload)
      };

    // student actions
    case 'ADD_STUDENT':
      return { ...state, students: [...state.students, action.payload] };
    case 'UPDATE_STUDENT':
      return {
        ...state,
        students: state.students.map((s) =>
          s.id === action.payload.id ? { ...s, ...action.payload } : s
        )
      };
    case 'DELETE_STUDENT':
      return {
        ...state,
        students: state.students.filter((s) => s.id !== action.payload)
      };

    default:
      return state;
  }
}

export default reducer;
