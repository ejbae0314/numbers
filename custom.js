let result = document.querySelector("#result");
let chance = document.querySelector("#chance");
let user = document.querySelector("#user");
let playBtn = document.querySelector("#play");
let resetBtn = document.querySelector("#reset");
let imgBox = document.querySelector("#imgBox");

let computerNum;
let chances = 5;
let history = [];

// 랜덤 숫자 생성
function randomNum() {
  computerNum = Math.floor(Math.random() * 100) + 1;
  console.log(computerNum);
}

randomNum();

// 게임 실행
function play() {
  let userNum = parseInt(user.value);

  // 숫자 입력 안 했을 때
  if (isNaN(userNum)) {
    result.textContent = "숫자를 입력해주세요";
    return;
  }

  // 범위 체크
  if (userNum < 1 || userNum > 100) {
    result.textContent = "1부터 100까지의 숫자를 입력하세요";
    return;
  }

  // 중복 숫자 체크
  if (history.includes(userNum)) {
    result.textContent = "이미 입력한 숫자입니다";
    return;
  }

  // 입력 숫자 저장
  history.push(userNum);
  console.log(history);

  // 찬스 감소
  chances--;
  chance.textContent = `남은 찬스 : ${chances}번`;

  // UP
  if (computerNum > userNum) {
    result.textContent = "UP";
    imgBox.src = "img/up.png";
  }

  // DOWN
  else if (computerNum < userNum) {
    result.textContent = "DOWN";
    imgBox.src = "img/down.png";
  }

  // BINGO
  else {
    result.textContent = "BINGO!";
    imgBox.src = "img/bingo.png";

    playBtn.disabled = true;
    user.disabled = true;

    return;
  }

  // GAME OVER
  if (chances === 0) {
    result.textContent = "GAME OVER";
    chance.textContent = `정답 : ${computerNum}`;

    playBtn.disabled = true;
    user.disabled = true;
  }
}

// 시작 버튼
playBtn.addEventListener("click", play);

// input 클릭 시 값 삭제
user.addEventListener("focus", () => {
  user.value = "";
});

// 리셋 버튼
resetBtn.addEventListener("click", reset);

// 게임 리셋
function reset() {
  chances = 5;

  // history 초기화 중요
  history = [];

  chance.textContent = `남은 찬스 : ${chances}번`;
  result.textContent = "결과화면 : up/down/bingo";

  playBtn.disabled = false;
  user.disabled = false;

  imgBox.src = "img/up or down.svg";

  user.value = "";

  randomNum();
}
