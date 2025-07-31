// client/src/redux/store.js
import { createStore } from 'redux';
import rootReducer from './reducers'; // This correctly imports the index.js file from the reducers folder.


const enhancer = window.__REDUX_DEVTOOLS_EXTENSION__ ? window.__REDUX_DEVTOOLS_EXTENSION__() : undefined;
const store = createStore(
    rootReducer,
    enhancer
);

export default store;
