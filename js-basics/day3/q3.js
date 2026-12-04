/**
 * 문제 3. 주문 폼 제출하기
 */

// 1. 주문 목록을 담을 orders를 빈 배열로 선언하세요. 새 배열로 바꿔 넣으므로 let을 씁니다
let orders = [];

// 2. 폼 요소를 form 변수에 저장한 뒤 submit 이벤트를 등록하고 event.preventDefault()로 새로고침을 막으세요.
const orderForm = document.querySelector("#order-form");
const fromBtn = document.querySelector("button");
const orderMsg = document.querySelector("#order-msg");
const orderList = document.querySelector("#order-list");

orderForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    // 3. Object.fromEntries(new FormData(form))로 입력값을 객체 data로 만드세요.
    const data = Object.fromEntries(new FormData(orderForm));
    // 4. 객체 스프레드로 data에 주문번호 no(orders.length + 1)를 더한 order 객체를 만드세요.
    let order = { no: `${orders.length + 1}`, ...data };
    // 5. 배열 스프레드로 기존 orders에 order를 더한 새 배열을 만들어 orders에 다시 넣으세요. push()를 쓰지 않습니다.
    orders = [...orders, order];
    // 6. #order-msg에 김칸트님, 카페라떼 2잔 주문 완료! (주문번호 1) 형식으로 표시하세요.
    let msg = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;
    orderMsg.textContent = msg;
    // 7 . createElement로 <li>를 만들어 #1 김칸트 - 카페라떼 x 2 형식으로 #order-list에 추가하세요.
    const liMain = document.createElement("li");
    liMain.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;
    orderList.append(liMain);
    // 8. 콘솔에 orders.length와 typeof order.qty를 출력하세요.
    console.log(orders.length, typeof order.qty);
    // 9. form.reset()으로 입력칸을 비우세요.
    orderForm.reset();
});
