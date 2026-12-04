// 초기 데이터 객체 배열
let todos = [
  { id: 1, text: "JavaScript 공부하기", completed: false },
  { id: 2, text: "과제 제출하기", completed: true },
];

// 화면 렌더링 함수
function renderTodos() {
  let list = document.querySelector("#todoList");
  list.innerHTML = "";

  // 개수 업데이트 (완료 / 전체)
  let completedCount = todos.filter((todo) => todo.completed).length;
  document.querySelector("#todoCount").textContent =
    `완료 ${completedCount} / 전체 ${todos.length}`;

  todos.forEach((todo) => {
    // 1. 카드(li) 생성
    let li = document.createElement("li");
    li.classList.add("todo-item");
    if (todo.completed) {
      li.classList.add("completed");
    }

    // 2. 체크박스 + 텍스트 영역 생성
    let contentDiv = document.createElement("div");
    contentDiv.classList.add("todo-content");
    contentDiv.onclick = () => toggleTodo(todo.id);

    let checkCircle = document.createElement("span");
    checkCircle.classList.add("check-circle");

    let textSpan = document.createElement("span");
    textSpan.classList.add("todo-text");
    textSpan.textContent = todo.text;

    contentDiv.append(checkCircle, textSpan);

    // 3. 삭제 버튼 생성
    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "삭제";
    deleteBtn.onclick = () => deleteTodo(todo.id);

    // 4. 조립 및 목록에 추가
    li.append(contentDiv, deleteBtn);
    list.append(li);
  });
}

// 할 일 추가 함수 (기존 구조 및 흐름 유지)
function addTodo() {
  // 1. 입력값 가져오기
  let input = document.querySelector("#todoInput");
  let text = input.value.trim();

  // 2. 빈 입력 확인
  if (text === "") {
    alert("할 일을 입력하세요.");
    return;
  }

  // 3. 새로운 객체 데이터 추가
  let newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
  };
  todos.push(newTodo);

  // 4. 화면 다시 그리기
  renderTodos();

  // 5. 입력창 초기화
  input.value = "";
}

// 완료 상태 토글
function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos();
}

// 할 일 삭제
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}

// 초기 실행
renderTodos();