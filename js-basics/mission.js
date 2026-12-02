//1단계. 회원 정보 출력
// const로 다음 변수를 선언하세요.
const name = "이수영",
    ageText = "17",
    course = "수영기초",
    day = "토",
    isMember = true,
    hasCoupon = true;

console.log(`회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일) `);

/*
 2단계. 나이 구분과 기본 요금

- `Number(ageText)`를 `age`에 담고 두 변수의 `typeof`를 출력하세요.
- `if / else if / else`로 `ageGroup`과 `baseFee`를 정하고 출력하세요.
- `ageText`를 `"30"`, `"70"`으로 바꿔 성인 60,000원과 경로 30,000원을 확인한 후 반드시 `"17"`로 되돌리세요.

예상 출력
회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일)
string number
구분: 청소년 / 기본 요금: 40000원
*/
let age = Number(ageText),
    ageGroup,
    baseFee;
console.log(`${typeof ageText} ${typeof age}`);
function re_result() {
    if (Number(age) >= 70) {
        ageGroup = "경로";
        baseFee = 30000;
    } else if (Number(age) > 17) {
        ageGroup = "성인";
        baseFee = 60000;
    } else {
        ageGroup = "청소년";
        baseFee = 40000;
    }
    console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);
}
//- `ageText`를 `"30"`, `"70"`으로 바꿔 성인 60,000원과 경로 30,000원을 확인한 후 반드시 `"17"`로 되돌리세요.
// age = "70";
// re_result(age);
// age = "30";
// re_result(age);
age = Number(ageText);
re_result(age);

/*
 3단계. 주말반과 할인

- `switch`에서 토·일을 같은 case 처리에 묶어 주말반과 추가 요금 5,000원을 정하세요. 그 외 요일은 평일반, 추가 요금 0원입니다.
- 요금 규칙 3·4 순서로 `fee`를 계산하세요. 회원 할인은 `Math.round(fee * 0.9)`를 사용하세요.
- 회원/비회원 표기는 삼항 연산자로 선택하세요.

회원이면서 쿠폰이 있으면 5,000원 추가 할인

계산 과정: 40,000 + 5,000 = 45,000 → 40,500 → 35,500원

예상 출력
    회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일)
    string number
    구분: 청소년 / 기본 요금: 40000원
    수영기초 주말반 · 회원 → 월 수강료 35500원
*/
// console.log(day);

let exCharge = 0,
    dayNam = "평일";
switch (day) {
    case "토":
    case "일":
        exCharge = 5000;
        dayNam = "주말";
        break;
}
fee = baseFee + exCharge;
let userFee = (isMember ? Math.round(fee * 0.9) : fee) - (hasCoupon ? 5000 : 0);
console.log(`수영기초 ${dayNam}반 · 회원 → 월 수강료 ${userFee}원`);
/*
#### 4단계. 누적 수강료

- `for`로 1~6개월 누적 수강료를 출력하세요. 0원부터 매달 `fee`를 더합니다.
- `total = 0`, `months = 0`에서 다시 시작하여 `while`로 누적 금액이 300,000원 이상이 되는 첫 달을 찾으세요.
- 디버거 중단점으로 `total`, `months`의 변화를 확인하세요. 반복문이 끝나지 않으면 Ctrl+C로 중단하세요.

**예상 출력**
    회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일)
    string number
    구분: 청소년 / 기본 요금: 40000원
    수영기초 주말반 · 회원 → 월 수강료 35500원
    1개월: 35500원
    2개월: 71000원
    3개월: 106500원
    4개월: 142000원
    5개월: 177500원
    6개월: 213000원
    9개월째에 누적 319500원으로 30만 원 이상이 됩니다.
*/

for (let i = 1; i <= 9; i++) {
    let exFee = userFee * i;
    if (i < 7) console.log(`${i}개월: ${exFee}원`);
    if (i === 9) {
        let exFeeSlice = String(exFee).slice(0, 1);
        console.log(`9개월째에 누적 ${exFee}원으로 ${exFeeSlice}0만원 이상이 됩니다.`);
    }
}

/*
#### 5단계. 수강생 명단을 배열로

다음 네 명을 `members` 배열에 담으세요. 한 명의 정보는 `[이름, 나이, 요일, 회원 여부, 쿠폰 여부]` 형식의 배열입니다. 강좌는 모두 `course`인 수영기초입니다.
- `for`로 한 명씩 꺼내 요금 규칙 1~4에 따라 `memberFee`를 계산하고 출력하세요.
- 계산한 금액을 `fees.push()`로 모으세요. 박건강은 비회원이므로 쿠폰 할인을 받지 않습니다.
- 수강생 수(`fees.length`), 요금 합계, 반올림한 평균을 출력하세요.

예상 출력
    회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일)
    string number
    구분: 청소년 / 기본 요금: 40000원
    수영기초 주말반 · 회원 → 월 수강료 35500원
    1개월: 35500원
    2개월: 71000원
    3개월: 106500원
    4개월: 142000원
    5개월: 177500원
    6개월: 213000원
    9개월째에 누적 319500원으로 30만 원 이상이 됩니다.
    === 수강생별 월 수강료 ===
    이수영: 35500원
    김칸트: 54000원
    박건강: 35000원
    최하늘: 60000원
    수강생 4명 · 합계 184500원 · 평균 46125원

    - `for`로 한 명씩 꺼내 요금 규칙 1~4에 따라 `memberFee`를 계산하고 출력하세요.
    - 계산한 금액을 `fees.push()`로 모으세요. 박건강은 비회원이므로 쿠폰 할인을 받지 않습니다.
    - 수강생 수(`fees.length`), 요금 합계, 반올림한 평균을 출력하세요
*/
let members = [
    { 이름: "이수영", 나이: "17", 요일: "토", 회원: true, 쿠폰: true },
    { 이름: "김칸트", 나이: "30", 요일: "화", 회원: true, 쿠폰: false },
    { 이름: "박건강", 나이: "70", 요일: "일", 회원: false, 쿠폰: true },
    { 이름: "최하늘", 나이: "45", 요일: "수", 회원: false, 쿠폰: false },
];
let memAllFee = 0,
    weekendCount = 0;
function feeResult(mem) {
    let memBaseFee,
        memUserFee,
        memFee,
        memExCharge = 0;
    if (Number(mem["나이"]) >= 70) memBaseFee = 30000;
    else if (Number(mem["나이"]) > 17) memBaseFee = 60000;
    else memBaseFee = 40000;
    switch (mem["요일"]) {
        case "토":
        case "일":
            memExCharge = 5000;
            weekendCount++;
            break;
    }
    memFee = memBaseFee + memExCharge;
    memUserFee = (mem["회원"] ? Math.round(memFee * 0.9) : memFee) - (mem["쿠폰"] && mem["회원"] ? 5000 : 0);
    memAllFee += memUserFee;
    console.log(`${mem["이름"]}: ${memUserFee}원`);
}
console.log("=== 수강생별 월 수강료 ===");
for (let member of members) {
    feeResult(member);
}
/*
#### 도전 과제

1. 명단에 `["정우주", "abc", "월", false, false]`를 추가하세요. `Number()`로 변환한 나이가 `Number.isNaN()` 검사에서 참이면 안내 문구를 출력하고 `continue`로 계산을 건너뛰세요.
2. `weekendCount`로 나이가 유효한 주말반 수강생 수를 회원 여부와 관계없이 세세요.
3. 합계를 `toLocaleString("ko-KR")`로 쉼표가 포함된 형식으로 출력하세요.

정우주를 추가해도 요금 계산을 마친 수강생 수는 `fees.length`인 4명입니다.

정우주: 나이를 확인해 주세요
수강생 4명 · 합계 184500원 · 평균 46125원
주말반 수강생: 2명
합계(쉼표 표시): 184,500원
*/
let newUser = { 이름: "정우주", 나이: "abc", 요일: "월", 회원: false, 쿠폰: false };
if (Number.isNaN(Number(newUser["나이"]))) console.log(`${newUser["이름"]}: 나이를 확인해 주세요`);
else members.push(newUser);
console.log(`수강생 ${members.length}명 · 합계 ${memAllFee}원 · 평균 ${memAllFee / members.length}원`);
console.log(`주말반 수강생: ${weekendCount}명`);
console.log(`합계(쉼표 표시): ${memAllFee.toLocaleString()}원`);
