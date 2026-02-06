import { useState } from "react";
import Button from "./Button";
import Board from "./Board";
import styles from "./App.module.css";

// 파라미터 n으로 숫자 값을 전달받아서 1과 n까지 랜덤한 정수를 리턴한다.
function random(n) {
  return Math.ceil(Math.random() * n);
}

// 주사위 게임 로직 구현
function App() {
  const [myHistory, setMyHistory] = useState([]);
  const [otherHistory, setOtherHistory] = useState([]);

  const handleRollClick = () => {
    const nextMyNum = random(6);
    const nextOtherNum = random(6);
    setMyHistory([...myHistory, nextMyNum]);
    setOtherHistory([...otherHistory, nextOtherNum]);
  };

  const handleClearClick = () => {
    setMyHistory([]);
    setOtherHistory([]);
  };

  const myNum = myHistory[myHistory.length - 1] || 1;
  const otherNum = otherHistory[otherHistory.length - 1] || 1;

  // return 부분을 소괄호로 감싸주게 되면 여러 줄에 걸쳐서 코드를 작성할 수 있다.
  return (
    <div className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>주사위 게임</h1>
        <Button color="purple" onClick={handleRollClick}>
          던지기
        </Button>
      </div>
      <hr className={styles.divider} />
      <h2 className={styles.subtitle}>경기 결과</h2>
      <div className={styles.boards}>
        <Board
          name="나"
          color="purple"
          gameHistory={myHistory}
          isLoser={myNum < otherNum}
        />
        <Board
          name="상대"
          color="red"
          gameHistory={otherHistory}
          isLoser={otherNum < myNum}
        />
      </div>
      <div className={styles.resetButton}>
        <Button color="navy" onClick={handleClearClick}>
          처음부터
        </Button>
      </div>
    </div>
  );
}

export default App;
