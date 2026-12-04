/**
 *  수량 버튼 (click 이벤트)
 *
 */

// 1. 가격 PRICE = 4500과 수량 qty = 0을 선언하세요. 수량은 바뀌므로 let을 씁니다.
let PRICE = 4500,
    qty = 0;
// 2. 화면의 수량(#qty)과 합계(#total)를 바꾸는 render() 함수를 만드세요. 합계는 toLocaleString("ko-KR")로 쉼표를 넣어 9,000원처럼 표시합니다.

function render(qty) {
    const qtyD = document.querySelector("#qty"),
        totalD = document.querySelector("#total");
    // let cnt = qty ? qty : Number(qtyD.textContent);
    qtyD.textContent = qty;
    totalD.textContent = `${(qty * PRICE).toLocaleString("ko-KR")}원`;
}

// 3.+ 버튼을 누르면 수량을 1 늘리고 render()를 호출한 뒤, 콘솔에 event.target.id와 수량을 출력하세요.
// 4.- 버튼도 같은 방식으로 만드세요. 단, 수량이 0이면 아무것도 하지 않고
document.querySelectorAll("button").forEach((btn, idx) => {
    btn.addEventListener("click", (evt) => {
        if (evt.target.id.includes("plus")) {
            qty++;
            render(qty);
        } else {
            if (qty > 0) {
                qty--;
                render(qty);
            }
        }
        //확인 시나리오: +를 3번 누른 뒤 -를 1번 누르세요. 이어서 -를 3번 더 누르세요.
        console.log(`${evt.target.id} ${qty}`);
    });
});

// 요청사항 글자 수 (input 이벤트)
// 5. 요청사항을 입력할 때마다 #req-len에 현재 글자 수/30을 표시하세요.
// 6. 글자 수가 25 이상이면 #req-len에 warn 클래스를 붙이고, 25 미만이면 떼세요.
// 힌트: classList.toggle("warn", 조건)은 조건이 true면 클래스를 붙이고 false면 뗍니다.
const request = document.querySelector("#request");
const reqLen = document.querySelector("#req-len");
request.addEventListener("input", (evt) => {
    let textLength = evt.target.value.length;
    // if (textLength >= 25) evt.target.classList.add("warn");
    // else evt.target.classList.remove("warn");
    evt.target.classList.toggle("warn", textLength >= 25);
    reqLen.textContent = `${textLength}/30`;
});
