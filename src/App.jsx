import { useState } from "react";
import "./App.css";

const CASES = [
    {
        title: "Case 1",
        cards: [
            { title: "Kort 1", text: "Hej med dig\n\nHvad siger vi så." },
            { title: "Kort 2", text: "Case 1 – Kort 2\n\nTekst her." },
            { title: "Kort 3", text: "Case 1 – Kort 3\n\nTekst her." },
            { title: "Kort 4", text: "Case 1 – Kort 4\n\nTekst her." },
        ],
    },
    {
        title: "Case 2",
        cards: [
            { title: "Kort 1", text: "Case 2 – Kort 1\n\nTekst her." },
            { title: "Kort 2", text: "Case 2 – Kort 2\n\nTekst her." },
            { title: "Kort 3", text: "Case 2 – Kort 3\n\nTekst her." },
            { title: "Kort 4", text: "Case 2 – Kort 4\n\nTekst her." },
        ],
    },
    {
        title: "Case 3",
        cards: [
            { title: "Kort 1", text: "Case 3 – Kort 1\n\nTekst her." },
            { title: "Kort 2", text: "Case 3 – Kort 2\n\nTekst her." },
            { title: "Kort 3", text: "Case 3 – Kort 3\n\nTekst her." },
            { title: "Kort 4", text: "Case 3 – Kort 4\n\nTekst her." },
        ],
    },
    {
        title: "Case 4",
        cards: [
            { title: "Kort 1", text: "Case 4 – Kort 1\n\nTekst her." },
            { title: "Kort 2", text: "Case 4 – Kort 2\n\nTekst her." },
            { title: "Kort 3", text: "Case 4 – Kort 3\n\nTekst her." },
            { title: "Kort 4", text: "Case 4 – Kort 4\n\nTekst her." },
        ],
    },
];

export default function App() {
    const [caseIndex, setCaseIndex] = useState(0);
    const [selectedCardIndex, setSelectedCardIndex] = useState(null);

    const currentCase = CASES[caseIndex];
    const selectedCard =
        selectedCardIndex === null ? null : currentCase.cards[selectedCardIndex];

    function goNextCase() {
        setSelectedCardIndex(null);
        setCaseIndex((prev) => (prev + 1) % CASES.length);
    }
    function goNextCard() {
        setSelectedCardIndex((prev) => (prev === null ? 0 : Math.min(prev + 1, 3)));
    }

    return (
        <div className="app">
            <header className="topbar">
                <div className="kicker">Samtalespil</div>
                <h1 className="title">{currentCase.title}</h1>
                <div className="meta">
                    {selectedCard ? "Læs kortet og tryk Næste" : "Vælg et kort"}
                </div>
            </header>

            {!selectedCard && (
                <main className="board">
                    <div className="ring">
                        {/* Cirkel + pile (med uret) */}
                        <div className="circle" aria-hidden="true"></div>
                        <div className="arrow arrow-top-right" aria-hidden="true"></div>
                        <div className="arrow arrow-right-bottom" aria-hidden="true"></div>
                        <div className="arrow arrow-bottom-left" aria-hidden="true"></div>
                        <div className="arrow arrow-left-top" aria-hidden="true"></div>

                        {/* Kort: fast placering (må ikke ændre position) */}
                        <button
                            className="card card-pos-1 card-c1"
                            onClick={() => setSelectedCardIndex(0)}
                            type="button"
                        >
                            <div className="cardTitle">{currentCase.cards[0].title}</div>
                            <div className="cardHint">Klik</div>
                        </button>

                        <button
                            className="card card-pos-2 card-c2"
                            onClick={() => setSelectedCardIndex(0)}
                            type="button"
                        >
                            <div className="cardTitle">{currentCase.cards[1].title}</div>
                            <div className="cardHint">Klik</div>
                        </button>

                        <button
                            className="card card-pos-3 card-c3"
                            onClick={() => setSelectedCardIndex(0)}
                            type="button"
                        >
                            <div className="cardTitle">{currentCase.cards[2].title}</div>
                            <div className="cardHint">Klik</div>
                        </button>

                        <button
                            className="card card-pos-4 card-c4"
                            onClick={() => setSelectedCardIndex(0)}
                            type="button"
                        >
                            <div className="cardTitle">{currentCase.cards[3].title}</div>
                            <div className="cardHint">Klik</div>
                        </button>
                    </div>
                </main>
            )}

            {selectedCard && (
                <main className="read">
                    <div className="readCard">
                        <div className="readTitle">{selectedCard.title}</div>
                        <div className="readText">{selectedCard.text}</div>

                        <div className="actions">
                            <button
                                className="btn ghost"
                                type="button"
                                onClick={() => setSelectedCardIndex(null)}
                            >
                                Tilbage
                            </button>

                            {selectedCardIndex < 3 ? (
                                <button className="btn" type="button" onClick={goNextCard}>
                                    Næste kort
                                </button>
                            ) : (
                                <button className="btn" type="button" onClick={goNextCase}>
                                    Næste case
                                </button>
                            )}
                        </div>
                    </div>
                </main>
            )}

            <footer className="footer">
                Case {caseIndex + 1} / {CASES.length}
            </footer>
        </div>
    );
}