// client/src/redux/actions/pollActions.js
// Action Types
export const CREATE_POLL = 'CREATE_POLL';
export const SUBMIT_ANSWER = 'SUBMIT_ANSWER';
export const UPDATE_POLL_RESULTS = 'UPDATE_POLL_RESULTS';

// Action Creators
export const createPoll = (pollData) => ({
    type: CREATE_POLL,
    payload: pollData,
});

export const submitAnswer = (answerData) => ({
    type: SUBMIT_ANSWER,
    payload: answerData,
});

export const updatePollResults = (results) => ({
    type: UPDATE_POLL_RESULTS,
    payload: results,
});
