import { useState } from 'react';
import './index.css';

export default function App () {
    const shows = [
        'Mad Men',
        'Succession',
        'The Sopranos',
        'Severance',
    ];

    // update memory, rerender: 
    const [selectedShow, setSelectedShow] = useState(null);

    function pickRandomShow() {
        const randomIndex = Math.floor(Math.random() * shows.length);
        const chosenShow = shows[randomIndex];

        setSelectedShow(chosenShow);
    }

    const showItems = shows.map( (show, index) => {
        return <li key={index}>{show}</li>
    });

    return (
        <div className="container">
            <h1>What to Watch?</h1>
            <ul>{showItems}</ul>
            <button onClick={pickRandomShow}>
                Spin the Wheel
            </button>

            { selectedShow && (
                <h2>Today we're watching: {selectedShow}</h2>
            )}
        </div>
    );
}