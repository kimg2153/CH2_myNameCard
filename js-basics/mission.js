//1단계. 회원 정보 출력
const name = "이수영",
    ageText = "17",
    course = "수영기초",
    day = "토",
    isMember = true,
    hasCoupon = true;

console.log(`회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일) `);

/*
 2단계. 나이 구분과 기본 요금
*/
let age = Number(ageText),
    ageGroup,
    baseFee;
console.log(`${typeof ageText} ${typeof age}`);
function re_result() {
    if (Number(age) >= 65) {
        ageGroup = "경로";
        baseFee = 30000;
    } else if (Number(age) >= 20) {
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
re_result(age);

/*
 3단계. 주말반과 할인
*/

let exCharge = 0,
    dayNam = "평일";
switch (day) {
    case "토":
    case "일":
        exCharge = 5000;
        dayNam = "주말";
        break;
}
let fee = baseFee + exCharge;
let userFee = (isMember ? Math.round(fee * 0.9) : fee) - (isMember && hasCoupon ? 5000 : 0);
console.log(`${course} ${dayNam}반 · ${isMember ? "회원" : "비회원"} → 월 수강료 ${userFee}원`);
/*
#### 4단계. 누적 수강료
*/

for (let i = 1; i <= 9; i++) {
    let exFee = userFee * i;
    if (i < 7) console.log(`${i}개월: ${exFee}원`);
    if (i === 9) {
        let exFeeSlice = String(exFee).slice(0, 1);
        console.log(`${i}개월째에 누적 ${exFee}원으로 ${exFeeSlice}0만원 이상이 됩니다.`);
    }
}

/*
#### 5단계. 수강생 명단을 배열로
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
    let memFee = memBaseFee + memExCharge;
    let memUserFee = (mem["회원"] ? Math.round(memFee * 0.9) : memFee) - (mem["쿠폰"] && mem["회원"] ? 5000 : 0);
    memAllFee += memUserFee;
    console.log(`${mem["이름"]}: ${memUserFee}원`);
}
console.log("=== 수강생별 월 수강료 ===");
for (let member of members) {
    feeResult(member);
}
/*
#### 도전 과제
*/
let newUser = { 이름: "정우주", 나이: "abc", 요일: "월", 회원: false, 쿠폰: false };
if (Number.isNaN(Number(newUser["나이"]))) console.log(`${newUser["이름"]}: 나이를 확인해 주세요`);
else members.push(newUser);
console.log(`수강생 ${members.length}명 · 합계 ${memAllFee}원 · 평균 ${memAllFee / members.length}원`);
console.log(`주말반 수강생: ${weekendCount}명`);
console.log(`합계(쉼표 표시): ${memAllFee.toLocaleString()}원`);
