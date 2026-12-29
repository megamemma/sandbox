export default function App () {
    const shows = [
        'Mad Men',
        'Succession',
        'The Sopranos',
        'Severance',
    ];

    const showItems = shows.map( (show, index) => {
        <li key={index}>{show}</li>
    });

    return (
        <div className="container">
            <h1>What to Watch?</h1>
            <ul>{showItems}</ul>
        </div>
    );
}