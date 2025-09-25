import React, { createContext, useState, useContext } from 'react';

const WeddingContext = createContext();

export const WeddingProvider = ({ children }) => {
    const [weddingData, setWeddingData] = useState({
        selectedServices: [],
        basicDetails: {
            budget: 5000,
            isComplete: false
        }
    });

    const updateWeddingData = (newData) => {
        setWeddingData(prevData => ({
            ...prevData,
            ...newData
        }));
    };

    return ( <
        WeddingContext.Provider value = {
            { weddingData, updateWeddingData } } > { children } <
        /WeddingContext.Provider>
    );
};

export { WeddingContext };