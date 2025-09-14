import React, { createContext, useState } from 'react';

export const WaterIntakeContext = createContext();

export const WaterIntakeProvider = ({ children }) => {
    const [waterIntake, setWaterIntake] = useState(0);

    const addWaterIntake = (amount) => {
        setWaterIntake(prevIntake => prevIntake + amount);
    };

    const getCurrentIntake = () => {
        return waterIntake;
    };

    return (
        <WaterIntakeContext.Provider value={{ waterIntake, addWaterIntake, getCurrentIntake }}>
            {children}
        </WaterIntakeContext.Provider>
    );
};