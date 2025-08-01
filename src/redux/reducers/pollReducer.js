const initialState = {
  // your initial poll state here
  polls: [],
  loading: false,
  error: null,
};

const pollReducer = (state = initialState, action) => {
  switch (action.type) {
    // Add your action cases here, e.g., 'CREATE_POLL', 'VOTE', etc.
    default:
      return state;
  }
};

export default pollReducer;