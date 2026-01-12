import { useState, useEffect } from "react";

import "./App.css";

export default function App() {
  const [start, setStart] = useState(false);
  return (
    <>
      <div>
        {start === false && <Start setStart={setStart} />}
        {start && <Question />}
      </div>
    </>
  );
}
console.log("hgot");
function Start({ setStart }) {
  return (
    <div className="start-container">
      <h1 className="title">🧠 2 Pics · 1 Word</h1>

      <p className="subtitle">
        Train your brain by combining images to discover new English words!
      </p>

      <ul className="rules">
        <li>🖼️ Look at the two images</li>
        <li>✍️ Type the word they form</li>
        <li>📘 Learn its meaning & example</li>
      </ul>

      <button className="start-btn" onClick={() => setStart(true)}>
        🚀 Start Learning
      </button>
    </div>
  );
}

const questions = [
  {
    img1: "/images/sun.jpg",
    img2: "/images/glass.jpg",
    imgAnswer: "/images/sunglasses.jpg",
    answer: "sunglasses",
    definition: "Dark glasses that you wear to protect your eyes from the sun.",
    example: "It is very bright today, so I am wearing my sunglasses.",
  },
  {
    img1: "/images/snow.jpg",
    img2: "/images/man.jpg",
    imgAnswer: "/images/snowman.jpg",
    answer: "snowman",
    definition: "A figure made of snow, usually with a face and a hat.",
    example: "The children built a large snowman in the front yard.",
  },
  {
    img1: "/images/rain.jpg",
    img2: "/images/bow.jpg",
    imgAnswer: "/images/rainbow.jpg",
    answer: "rainbow",
    definition: "A multi-colored arch in the sky made by sunlight and rain.",
    example: "After the rain stopped, a beautiful rainbow appeared.",
  },
  {
    img1: "/images/cup.jpg",
    img2: "/images/cake.jpg",
    imgAnswer: "/images/cupcake.jpg",
    answer: "cupcake",
    definition: "A small cake intended to be eaten by one person.",
    example: "She bought a chocolate cupcake for her birthday treat.",
  },
  {
    img1: "/images/basket.jpg",
    img2: "/images/ball.jpg",
    imgAnswer: "/images/basketball.jpg",
    answer: "basketball",
    definition: "A game where two teams try to throw a ball through a hoop.",
    example: "We went to the court to play a game of basketball.",
  },
  {
    img1: "/images/ear.jpg",
    img2: "/images/ring.jpg",
    imgAnswer: "/images/earring.jpg",
    answer: "earring",
    definition: "A piece of jewelry that you wear on your ear.",
    example: "She wore beautiful gold earrings to the party.",
  },
  {
    img1: "/images/tooth.jpg",
    img2: "/images/brush.jpg",
    imgAnswer: "/images/toothbrush.jpg",
    answer: "toothbrush",
    definition: "A small brush used for cleaning your teeth.",
    example: "Dentists recommend using a toothbrush twice a day.",
  },
  {
    img1: "/images/key.jpg",
    img2: "/images/board.jpg",
    imgAnswer: "/images/keyboard.jpg",
    answer: "keyboard",
    definition: "A set of buttons used to type on a computer or piano.",
    example: "I use a wireless keyboard to type my homework.",
  },
  {
    img1: "/images/star.jpg",
    img2: "/images/fish.jpg",
    imgAnswer: "/images/starfish.jpg",
    answer: "starfish",
    definition: "A sea creature shaped like a star with five arms.",
    example: "We saw a orange starfish in the water at the beach.",
  },
  {
    img1: "/images/honey.jpg",
    img2: "/images/bee.jpg",
    imgAnswer: "/images/honeybee.jpg",
    answer: "honeybee",
    definition: "A type of bee that lives in a hive and makes honey.",
    example: "A honeybee was flying around the flowers in the garden.",
  },
];

questions.sort(() => Math.random() - 0.5);

function Question() {
  const [img, setImg] = useState(0);
  const [checkAnswer, setCheckAnswer] = useState("");
  const [showEnd, setShowEnd] = useState(false);
  const [lifeLeft, setLifeLeft] = useState(3);
  const [errors, setErrors] = useState(0);
  function nextQuestion() {
    if (img < questions.length - 1) {
      setImg(img + 1);
      setLifeLeft(3);
    } else {
      setShowEnd(true);
    }
    setCheckAnswer("");
  }
  if (showEnd) {
    return <End errors={errors} />;
  }
  const isCorrect =
    checkAnswer.toLowerCase().replace(/\s+/g, "") === questions[img].answer;
  const isWrong = //length
    checkAnswer.toLowerCase().replace(/\s+/g, "").length ===
    questions[img].answer.length;

  return (
    <div className="container">
      <div className="hud-header">
        <p className="progress">
          Word {img + 1} / {questions.length}
        </p>
        <p className="errors">Wrong: {errors}</p>
        <p className="life-left">HP: {"❤️".repeat(lifeLeft)}</p>
      </div>

      <div className="question-display">
        <img
          src={questions[img].img1}
          className="img1"
          referrerPolicy="no-referrer"
        />
        <h2 id="plus">+</h2>
        <img
          src={questions[img].img2}
          className="img2"
          referrerPolicy="no-referrer"
        />
        <h2 id="equals">= ?</h2>
      </div>
      <div className="answer-section">
        <Answer
          checkAnswer={checkAnswer}
          setCheckAnswer={setCheckAnswer}
          isCorrect={isCorrect}
          isWrong={isWrong}
          img={img}
          lifeLeft={lifeLeft}
          setLifeLeft={setLifeLeft}
        />
        {isCorrect ? (
          <Definition
            meaning={questions[img].definition}
            example={questions[img].example}
            img={img}
            nextQuestion={nextQuestion}
          />
        ) : (
          isWrong && <p className="wrong-answer">Wrong!</p>
        )}
        <>
          {lifeLeft === 0 && <Wrong />}
          {lifeLeft === 0 && (
            <Definition
              meaning={questions[img].definition}
              example={questions[img].example}
              img={img}
              nextQuestion={nextQuestion}
              lifeLeft={lifeLeft}
              errors={errors}
              setErrors={setErrors}
            />
          )}
        </>
      </div>
    </div>
  );
}
function Answer({
  checkAnswer,
  setCheckAnswer,
  isCorrect,
  isWrong,
  img,
  lifeLeft,
  setLifeLeft,
}) {
  useEffect(() => {
    if (isWrong && !isCorrect) {
      setLifeLeft((prev) => prev - 1);
    }
  }, [isWrong]);

  return (
    <div className="answer">
      <h2>Word Name ?</h2>
      <input
        className={`input ${
          isCorrect ? "correct-input" : isWrong && "wrong-input"
        }`}
        type="text"
        value={checkAnswer}
        maxLength={questions[img].answer.length}
        onChange={(e) => setCheckAnswer(e.target.value.replace(/\s/g, ""))}
        disabled={isCorrect || lifeLeft === 0}
      />
      <p id="word-size">{questions[img].answer.length} Letters</p>
    </div>
  );
}

function Definition({
  meaning,
  example,
  img,
  nextQuestion,
  lifeLeft,
  setErrors,
}) {
  return (
    <div className="definition">
      <h2 className={`${lifeLeft === 0 ? "wrong" : "correct"}`}>
        {lifeLeft === 0 ? "Try to Learn !" : "Correct! 🎉"}
      </h2>
      <p id="meaning">Meaning : {meaning} </p>
      <p id="example">Example in a context : {example}</p>
      <img
        src={questions[img].imgAnswer}
        className={`${lifeLeft === 0 ? "redImg" : "greenImg"}`}
        referrerPolicy="no-referrer"
      />
      <p id="ready">Ready for another word ? Click NEXT!</p>
      <button
        id="next"
        onClick={() => {
          nextQuestion();
          lifeLeft === 0 && setErrors((prev) => prev + 1);
        }}
      >
        NEXT
      </button>
    </div>
  );
}
function Wrong() {
  return (
    <div className="wrong-card">
      <h2 className="wrong-title">😅 Almost there!</h2>

      <p className="wrong-subtitle">
        You ran out of chances, but that’s how learning works.
      </p>

      <div className="wrong-divider"></div>

      <p className="wrong-reveal">Here’s the correct word 👇</p>
    </div>
  );
}

function End({ errors }) {
  return (
    <div className="end-container">
      <h1 className="end-title">🎉 Well Done!</h1>

      <p className="end-text">
        You completed the word challenge and learned new English vocabulary.
      </p>

      <p className="count-errors">“Incorrect answers : {errors}”</p>
      <p className="end-motivation">
        Keep practicing — every word makes you smarter 💡
      </p>

      <button className="restart-btn" onClick={() => window.location.reload()}>
        🔁 Play Again
      </button>
    </div>
  );
}
