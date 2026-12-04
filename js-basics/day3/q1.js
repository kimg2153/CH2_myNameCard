/**
 * q1.js에서 다음 순서로 작성하세요.
 *
 */

//1. querySelector로 제목(#cafe-title)을, querySelectorAll로 메뉴(.menu) 전체를 가져오세요.
const cafeTitle = document.querySelector("#cafe-title");
const menus = document.querySelectorAll(".menu");
//2. 제목의 textContent와 메뉴 개수(length)를 콘솔에 출력하세요.
console.log(cafeTitle.textContent);
console.log(menus.length);
// 오늘의 메뉴 4
//3. forEach로 메뉴를 1. 아메리카노 형식으로 출력하세요. 힌트: forEach((menu, index) => ...)처럼 두 번째 매개변수로 순서(0부터 시작)를 받을 수 있습니다.
menus.forEach((menu, index) => console.log(`${index + 1}. ${menu.textContent}`));
//4. 제목을 "KANT 카페 메뉴판"으로 바꾸세요.
cafeTitle.textContent = "KANT 카페 메뉴판";
//5. 카페라떼(두 번째 메뉴)에 classList.add()로 best 클래스를 추가하세요.
menus[1].classList.add("best");
//6. 녹차라떼(네 번째 메뉴)에 classList.toggle()로 soldout 클래스를 붙이고, classList.contains()로 결과를 출력하세요.
menus[3].classList.toggle("soldout");
console.log(`녹차라떼 품절 여부: ${menus[3].classList.contains("soldout")}`);
//7. createElement로 class="menu"인 <li>아이스티</li>를 만들어 목록 맨 뒤에 추가하세요.
let createLi = document.createElement("li");
createLi.classList.add("menu");
createLi.textContent = "아이스티";
document.querySelector(".menu-list").append(createLi);
//8. 바닐라라떼(세 번째 메뉴)를 remove()로 삭제하세요.
menus[3].remove();
//9 #notice에 innerHTML로 "<b>NEW</b> 아이스티 출시!"를 넣으세요.
document.querySelector("#notice").innerHTML = "<b>NEW</b> 아이스티 출시!";
//10. `.menu`를 **다시 선택해** 최종 메뉴 수를 출력하세요.
console.log(`최종 메뉴 수: ${document.querySelectorAll(".menu").length}`);
