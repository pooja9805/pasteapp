import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    pastes:localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) : [] ,
    currentPaste: null
};
const pasteSlice = createSlice({
    name: "paste",
    initialState: initialState,
    reducers: {
        addToPastes: (state, action) => {
            state.pastes.push(action.payload);
        },
        updateToPastes: (state, action) => {
            state.pastes = action.payload;
        },  
        resetAllPastes: (state) => {
            state.pastes = [];
        },
        removeFromPastes: (state, action) => {
            state.pastes = state.pastes.filter(
                (paste) => paste.id !== action.payload
            );
        },  
        setCurrentPaste: (state, action) => {
            state.currentPaste = action.payload;
        }
    }
});

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes, setCurrentPaste } = pasteSlice.actions;
export default pasteSlice.reducer;          
