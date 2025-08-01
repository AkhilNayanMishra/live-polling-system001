import { combineReducers } from 'redux';
import pollReducer from './pollReducer';

const rootReducer = combineReducers({
  polls: pollReducer,
  // Add other reducers here if you have them
});

export default rootReducer;