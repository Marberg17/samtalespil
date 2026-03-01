import { useState } from "react";
import "./App.css";

const CASES = [
    {
        title: "Case 1",
        cards: [
            { title: "Kort 1", text: "Dette spil er udviklet som et interaktivt samtaleværktøj med fokus på struktur, refleksion og progression. Ideen bag spillet er at skabe en enkel, visuel og intuitiv ramme, hvor deltagerne guides gennem en række cases og tilhørende kort i en fast rækkefølge. Hver case består af fire kort, som er placeret i en cirkulær formation. Den cirkulære struktur er ikke tilfældig, men symboliserer bevægelse, kontinuitet og sammenhæng mellem de enkelte trin. Spilleren kan vælge et kort og bliver derefter ført ind på en læseside, hvor indholdet præsenteres tydeligt og opdelt med linjeskift for at skabe overblik og ro.\n" +
                    "\n" +
                    "Flowet i spillet er bevidst lineært, så man bevæger sig fra kort 1 til kort 2, videre til kort 3 og til sidst kort 4. Først når man har gennemført det fjerde kort, bliver det muligt at gå videre til næste case. Denne struktur sikrer, at indholdet opleves i den rækkefølge, det er tænkt, og at ingen centrale refleksioner springes over. Samtidig har spilleren mulighed for at gå tilbage undervejs, hvilket giver fleksibilitet og kontrol, uden at bryde den overordnede progression.\n" +
                    "\n" +
                    "Det visuelle udtryk er holdt bevidst afdæmpet og professionelt. Hvert kort har sin egen farvetone i rolige, ikke-skrigende nuancer, og når et kort åbnes, tilpasses baggrundsfarven diskret til den pågældende kortfarve. Dette skaber en sammenhængende oplevelse og understøtter følelsen af at være “inde” i det valgte spor. Den cirkulære ring med pile mellem kortene illustrerer retningen med uret og tydeliggør bevægelsen gennem processen.\n" +
                    "\n" +
                    "Når alle fire cases er gennemført, afsluttes spillet med en slutskærm. Her vises teksten “Spillet er slut!” sammen med en valgfri forklarende eller refleksiv tekst, for eksempel en beskrivelse af projektets inspiration eller formål. På denne side findes også knappen “Prøv igen”, som nulstiller spillet og fører deltageren tilbage til Case 1, så processen kan gennemføres på ny." },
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
const END_SCREEN = {
    title: "Spillet er slut!",
    note: "Det her var min inspiration til projektet.\n\n(Skriv din egen tekst her)",
};
const CARD_BACKGROUND = [
    "#eef3f7", // Kort 1
    "#eef7f2", // Kort 2
    "#f7f1ea", // Kort 3
    "#f3eef7", // Kort 4
];

export default function App() {
    const [caseIndex, setCaseIndex] = useState(0);
    const [selectedCardIndex, setSelectedCardIndex] = useState(null);
    const [isGameOver, setIsGameOver] = useState(false);

    const currentCase = CASES[caseIndex];
    const selectedCard =
        selectedCardIndex === null ? null : currentCase.cards[selectedCardIndex];

    function goNextCase() {
        setSelectedCardIndex(null);

        setCaseIndex((prev) => {
            const next = prev + 1;

            // Hvis vi går videre fra sidste case -> slutskærm
            if (next >= CASES.length) {
                setIsGameOver(true);
                return prev; // caseIndex er ligegyldig når isGameOver=true
            }

            return next;
        });
    }
    function goNextCard() {
        setSelectedCardIndex((prev) => (prev === null ? 0 : Math.min(prev + 1, 3)));
    }
    function restartGame() {
        setIsGameOver(false);
        setCaseIndex(0);
        setSelectedCardIndex(null);
    }

    return (
        <div
            className="app"
            style={
                selectedCardIndex !== null && !isGameOver
                    ? { backgroundColor: CARD_BACKGROUND[selectedCardIndex] }
                    : undefined
            }
        >
            <header className="topbar">
                <div className="kicker">Samtalespil</div>
                <h1 className="title">{currentCase.title}</h1>
                <div className="meta">
                    {selectedCard ? "Læs kortet og tryk Næste" : "Vælg et kort"}
                </div>
            </header>

            {isGameOver && (
                <main className="read">
                    <div className="readCard">
                        <div className="readTitle">{END_SCREEN.title}</div>
                        <div className="readText">{END_SCREEN.note}</div>

                        <div className="actions">
                            <button className="btn" type="button" onClick={restartGame}>
                                Prøv igen
                            </button>
                        </div>
                    </div>
                </main>
            )}
            {!isGameOver && !selectedCard && (
                <main className="board">
                    <div className="ring">
                        {/* Cirkel + pile (med uret) */}
                        <svg className="flow" viewBox="0 0 100 100" aria-hidden="true">
                            <defs>
                                <marker
                                    id="arrowHead"
                                    markerWidth="6"
                                    markerHeight="6"
                                    refX="5"
                                    refY="3"
                                    orient="auto"
                                >
                                    <path d="M0,0 L6,3 L0,6 Z" />
                                </marker>
                            </defs>

                            {/* Baggrunds-ring */}
                            <circle className="flowCircle" cx="50" cy="50" r="38" />

                            {/* 4 buer mellem kortene (stopper før hvert kort) */}
                            <path className="flowArc" d="M50 12 A38 38 0 0 1 88 50" />
                            <path className="flowArc" d="M88 50 A38 38 0 0 1 50 88" />
                            <path className="flowArc" d="M50 88 A38 38 0 0 1 12 50" />
                            <path className="flowArc" d="M12 50 A38 38 0 0 1 50 12" />

                            {/* Pilene placeret midt mellem kortene (med uret) */}
                            <path
                                className="flowArrow"
                                markerEnd="url(#arrowHead)"
                                d="M66 20 A38 38 0 0 1 80 34"
                            />

                            <path
                                className="flowArrow"
                                markerEnd="url(#arrowHead)"
                                d="M80 66 A38 38 0 0 1 66 80"
                            />

                            <path
                                className="flowArrow"
                                markerEnd="url(#arrowHead)"
                                d="M34 80 A38 38 0 0 1 20 66"
                            />

                            <path
                                className="flowArrow"
                                markerEnd="url(#arrowHead)"
                                d="M20 34 A38 38 0 0 1 34 20"
                            />
                        </svg>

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
            {!isGameOver && selectedCard && (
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