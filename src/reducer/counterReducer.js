// reducer is a pure function that receives two things (state, action) 
// based on the action receives from the context provider it will return the value

const counterReducer = (state, action) => {
    switch (action.type) {
        case "INCREMENT":
            return state + 1;

        case "DECREMENT":
            return state - 1;

        case "RESET":
            return 0;

        default:
            return state;
    }
};

export default counterReducer;
