export default function App () {
    const shows = [
        'Mad Men',
        'Succession',
        'The Sopranos',
        'Severance',
    ];

    function pickRandomShow() {
        const randomIndex = Math.floow(Math.random() * shows.length);
        const chosenShow = shows[randomIndex];
        alert(`Today, we're watching: ${chosenShow}`);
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
        </div>
    );
}