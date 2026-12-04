/**
 *  문제 5. 커피 만들기 비동기 처리
 *
 */

// ① 비동기 실행 순서 확인하기
// 다음 코드를 작성하고 실행하여 출력 순서를 확인하세요.
// console.log("주문 접수");

// setTimeout(() => {
//     console.log("커피 완성");
// }, 1000);

// console.log("다음 손님 받기");

// ② async / await 사용하기
// ①번 코드를 실행해 확인한 뒤 주석 처리하고, 다음 makeCoffee() 함수는 제공된 코드를 그대로 사용하세요.
// 커피를 만드는 비동기 함수
function makeCoffee(menu, ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (menu === "") {
                // 주문 실패
                reject(new Error("메뉴를 선택해 주세요"));
            } else {
                // 주문 성공
                resolve(`${menu} 완성`);
            }
        }, ms);
    });
}

// 다음 요구사항을 만족하는 async function main()을 작성하세요.
// 1."커피 주문 시작"을 출력하세요.
console.log("커피 주문 시작");
// 2. await를 사용해 아메리카노를 주문하고 결과를 출력하세요.
console.log(await makeCoffee("아메리카노", 1000));
// 3. 아메리카노가 완성되면 await를 사용해 카페라떼를 주문하고 결과를 출력하세요.
console.log(await makeCoffee("카페라떼", 1500));
// 4. 마지막으로 await를 사용해 메뉴를 선택하지 않은 주문을 실행하세요.
// 5. 주문을 처리하는 코드를 try 안에 작성하고, catch에서 "주문 실패:"와 error.message를 출력하세요.
try {
    await makeCoffee("", 500);
} catch (error) {
    console.log("주문 실패:", error.message);
}
// 6 main() 함수를 호출하세요.
// main();  에러 때문에 주석처리 합니다..

/** 도전 과제 (선택) fetch 사용하기 */

//  async / await와 fetch()를 사용해 다음 URL에서 데이터를 가져오세요.
const url = "https://jsonplaceholder.typicode.com/todos/1";
async function main(url) {
    const response = await fetch(url);
    const data = await response.json();
    console.log(`title:${data.title} completed:${data.completed}`);
}
await main(url);
