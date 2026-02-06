import Dice from "./Dice";
import styles from "./Board.module.css";

function Board({ name, color, gameHistory, isLoser }) {
  // 현재 점수는 gameHistory 배열의 마지막 요소인데 처음에 gameHistory 배열이 비어있을 경우 1로 설정
  const num = gameHistory[gameHistory.length - 1] || 1;
  // 총점은 gameHistory 배열에 있는 요소들을 모두 더한 값
  // reduce 메소드를 활용하면 배열 요소들의 합을 쉽게 구할 수 있다.
  const sum = gameHistory.reduce((a, b) => a + b, 0);
  const boardClassNames = `${styles.board} ${isLoser ? styles.loser : ""}`;

  return (
    <div className={boardClassNames}>
      <div className={styles.diceContainer}>
        <h2 className={styles.title}>{name}</h2>
        <Dice color={color} num={num} />
      </div>
      <div className={styles.totalScore}>
        <span className={styles.score}>{sum}</span>점
      </div>
      <div className={styles.gameHistory}>{gameHistory.join(", ")}</div>
      {/* join 메소드는 아규먼트로 전달한 값을 배열의 각 요소들 사이에 넣어서 하나의 문자열로 만들어 준다. */}
    </div>
  );
}

export default Board;
