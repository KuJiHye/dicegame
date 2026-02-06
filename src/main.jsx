import { createRoot } from "react-dom/client";
// 확장자가 없는 이유는 Vite 같은 툴로 프로젝트를 생성하면 js나 jsx 파일을 임포트할 때 확장자를 생략할 수 있도록 설정을 해주기 때문이다.
import App from "./App";
// from 키워드 없이 CSS 파일을 임포트해 주기만 하면 CSS가 적용된다.
import "./index.css";

createRoot(document.getElementById("root")).render(<App />);
