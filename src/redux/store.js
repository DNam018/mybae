import { configureStore } from "@reduxjs/toolkit";
import counterRedecer from "./features/counterSlice";

export const store = configureStore({
    reducer: {
        counter: counterRedecer,
    }
});