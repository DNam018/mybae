import React from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';

const DisplayCouter = () => {
    const count = useSelector((state) => state.counter.value);

    return (
        <div>
            <p>Count: {count}</p>
        </div>
    );
}


export default DisplayCouter;
