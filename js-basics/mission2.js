let members1 = [
    { 이름: "이수영", 나이: "17", 요일: "토", 회원: true, 쿠폰: true },
    { 이름: "김칸트", 나이: "30", 요일: "화", 회원: true, 쿠폰: false },
    { 이름: "박건강", 나이: "70", 요일: "일", 회원: false, 쿠폰: true },
    { 이름: "최하늘", 나이: "45", 요일: "수", 회원: false, 쿠폰: false },
];
/*
5번 문제 — 요금 규칙을 함수로 나누기

호이스팅 확인: 40000원
이수영: 35500원
김칸트: 54000원
정우주: 나이를 확인해 주세요
*/
// 함수 선언문 함수 : 선언문	연령별 기본 요금을 반환합니다. age가 Number.isNaN()이면 null을 반환합니다.

//확인 질문:** 1번처럼 `applyDiscount`를 선언보다 위에서 호출하면 어떤 오류가 날까요? 직접 실행해 오류 메시지를 확인한 뒤 그 줄을 지우세요.
// console.log(`${members[0]["이름"]}: ${calcFee(members[0]["나이"], members[0]["요일"], members[0]["회원"], members[0]["쿠폰"])}원`);

//1. **파일 맨 위**, 즉 `getBaseFee` 선언보다 위에서 `getBaseFee(17)`을 호출해 출력하세요. 함수 선언문은 호이스팅되므로 정상 실행됩니다.
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);
// 함수 선언문
function getBaseFee(age) {
    return Number(age) >= 65 ? 30000 : Number(age) >= 20 ? 60000 : 40000;
}
// 함수 표현식 함수
const getWeekendFee = function (day) {
    switch (day) {
        case "토":
        case "일":
            return 5000;
        default:
            return 0;
    }
};
// 화살표 함수
const applyDiscount = (fee, isMember, hasCoupon = false) => (isMember ? Math.round(fee * 0.9) : fee) - (isMember && hasCoupon ? 5000 : 0);
// 함수 선언문
function calcFee(ageText, day, isMember, hasCoupon) {
    if (Number.isNaN(Number(ageText))) return "나이를 확인해 주세요";
    let feeVal = getBaseFee(ageText);
    let weekFeeVal = getWeekendFee(day);
    return `${applyDiscount(feeVal + weekFeeVal, isMember, hasCoupon)}원`;
}
//2. 이수영(`"17"`, `"토"`, 회원, 쿠폰 있음)의 수강료를 출력하세요.
console.log(`${members1[0]["이름"]}: ${calcFee(members1[0]["나이"], members1[0]["요일"], members1[0]["회원"], members1[0]["쿠폰"])}`);
//3. 김칸트(`"30"`, `"화"`, 회원)는 **네 번째 인수를 생략하고** `calcFee`를 호출하세요. `applyDiscount`의 기본값 `hasCoupon = false`가 적용되어야 합니다.
console.log(`${members1[1]["이름"]}: ${calcFee(members1[1]["나이"], members1[1]["요일"], members1[1]["회원"])}`);
//4. 정우주(`"abc"`, `"월"`, 비회원, 쿠폰 없음)는 널 병합 연산자를 사용해 `calcFee(...) ?? "나이를 확인해 주세요"`의 결과를 출력하세요.
let newUser = { 이름: "정우주", 나이: "abc", 요일: "월", 회원: false, 쿠폰: false };
console.log(`${newUser["이름"]}: ${calcFee(newUser["나이"], newUser["요일"], newUser["회원"])}`);

/**
 *
 * 6번 문제 — 객체 배열과 콜백으로 명단 처리하기
 */

/**
 *
 *  한바다의 계산 과정은 40,000 + 5,000 = 45,000 → 40,500원입니다.
 *  예상 출력 (5번 문제 출력 뒤에 이어집니다)
 *  === 수강생 명단 ===
    수강생 6명 / 첫 번째: 한바다 / 마지막: 정우주
    한바다: 40500원
    이수영: 35500원
    김칸트: 54000원
    박건강: 35000원
    최하늘: 60000원
    정우주: 나이를 확인해 주세요
    계산 완료 5명 · 합계 225,000원 · 평균 45,000원
    박건강 등록 여부: true / 최하늘 위치: 4 / 강하늘 위치: -1
    기존 수강생: 이수영,김칸트,박건강,최하늘
 * 
 *
 *
 */
// 1.  1일차 표의 네 명을 객체로 만들어 members 배열에 담으세요.
let members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
];
// 2. push()로 정우주("abc", "월", 비회원, 쿠폰 없음)를 맨 뒤에, unshift()로 한바다("8", "일", 회원, 쿠폰 없음)를 맨 앞에 추가하세요.
members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false });
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false });
// 3. length, [0], at(-1)로 수강생 수와 첫 번째·마지막 수강생 이름을 출력하세요.
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`);
// 4. 배열과 콜백 함수를 받아 for...of로 요소를 하나씩 콜백에 넘기는 forEachMember(list, action) 함수를 만드세요.
//  names 배열에 이름을 push()합니다.
let names = [],
    fees = [];
function forEachMember(list, action) {
    for (let val of list) {
        let fee = action(val.ageText, val.day, val.isMember, val.hasCoupon);
        console.log(`${val.name}: ${fee}`);
        //  문제 5의 calcFee()로 수강료를 구합니다. 결과가 null이면 안내 문구를 출력하고 return으로 콜백을 끝냅니다.
        if (!fee.includes("나이를")) {
            names.push(val.name);
            //  계산한 금액은 fees 배열에 push()하고 출력합니다.
            fees.push(fee.replace("원", ""));
        } else return;
    }
}
forEachMember(members, calcFee);

function fSum(feef) {
    let sumNums = 0;
    for (let f of feef) {
        sumNums += Number(f);
        console.log(sumNums);
    }
    return sumNums;
}

let feeSum = fSum(fees);
// fees의 합계와 반올림한 평균을 toLocaleString("ko-KR")로 출력하세요. 인원은 fees.length를 사용합니다.
console.log(`계산 완료 ${fees.length}명 · 합계 ${feeSum.toLocaleString("ko-KR")}원 · 평균 ${(feeSum / fees.length).toLocaleString("ko-KR")}원`);
// names에서 includes()로 박건강이 있는지, indexOf()로 최하늘과 강하늘의 위치를 출력하세요.
console.log(`박건강 등록 여부: ${names.indexOf("박건강") ? true : false} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`);
// slice(1, 5)로 1일차부터 있던 수강생 네 명만 잘라 템플릿 리터럴로 출력하세요.

let firMember = members.slice(1, 5);
console.log(`기존 수강생: ${firMember[0].name},${firMember[1].name},${firMember[2].name},${firMember[3].name}`);

/**
 * 7번 문제 — 센터 정보를 객체로 관리하고 JSON으로 저장하기
 *
 */

const center = {
    name: "KANT 체육센터",
    phone: "02-123-4567",
    courses: ["수영기초", "아쿠아로빅"],
    memo: "임시 메모",
};

// 1. 수정: phone을 "02-765-4321"로 바꾸세요.
center.phone = "02-765-4321";
// 2. 삭제: delete로 memo를 지우세요.
delete center.memo;
// 3. 추가: openTime 속성에 "06:00"을 추가하세요.
center.openTime = "06:00";
// 4. 배열 속성에 추가: courses에 "필라테스"를 push()하세요.
center.courses.push("필라테스");
// 5. 추가: monthlyTotal 속성에 문제 6에서 구한 합계를 넣으세요.
center.monthlyTotal = feeSum;
// 6. JSON.stringify()로 center를 JSON 문자열 json으로 바꿔 출력하세요.
let centerForJson = JSON.stringify(center);
console.log(centerForJson);
// 7. JSON.parse()로 json을 다시 객체 saved로 바꾸고, json과 saved의 typeof를 출력하세요.
let saved = JSON.parse(centerForJson);
console.log(typeof centerForJson, typeof saved);
// 8. saved에서 센터 이름, 강좌 수, 마지막 강좌, 쉼표를 넣은 이번 달 수강료를 꺼내 한 줄로 출력하세요.
console.log(`${center.name} · 강좌 ${center.courses.length}개 (최근 추가: ${center.courses.at(-1)}) · 이번 달 수강료 ${feeSum.toLocaleString("ko-KR")}원`);
