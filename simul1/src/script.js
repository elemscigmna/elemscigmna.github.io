const tempSlider = document.getElementById('temp-slider');
const amountSlider = document.getElementById('amount-slider');
const tempDisplay = document.getElementById('temp-display');
const amountDisplay = document.getElementById('amount-display');
const solutePile = document.getElementById('solute-pile');
const water = document.getElementById('water');
const dissolvedText = document.getElementById('dissolved-text');
const undissolvedText = document.getElementById('undissolved-text');
const feedbackText = document.getElementById('feedback-text');

tempSlider.addEventListener('input', updateSimulation);
amountSlider.addEventListener('input', updateSimulation);

function updateSimulation() {
  let temp = parseInt(tempSlider.value);
  let amount = parseInt(amountSlider.value);
  
  tempDisplay.innerText = temp;
  amountDisplay.innerText = amount;

  // 온도가 올라갈수록 용해도가 우상향하며 증가하는 설탕의 특징 반영
  let maxSolubility = 180 + (temp * 2.5); 

  // 녹은 양과 가라앉은 양 계산
  let dissolved = Math.min(amount, maxSolubility);
  let undissolved = Math.max(0, amount - maxSolubility);

  // 화면 수치 업데이트
  dissolvedText.innerText = dissolved.toFixed(1) + " g";
  undissolvedText.innerText = undissolved.toFixed(1) + " g";

  // [수정됨] 극명한 색상 변화를 위한 배율 대폭 증가 및 진한 갈색 베이스 적용
  // 최대치인 250g이 다 녹았을 때 투명도(Alpha)가 0.9에 도달하여 아주 진해지도록 설정
  let colorIntensity = (dissolved / 250) * 0.85; 
  // 더 무겁고 진한 갈색(RGB: 120, 60, 20) 적용
  let activeColor = `rgba(120, 60, 20, ${colorIntensity + 0.05})`;

  // 상태 메시지 및 물 색상 동적 제어
  if (undissolved === 0) {
    feedbackText.innerText = "✨ 모두 투명하게 녹았습니다!";
    feedbackText.style.color = "#27ae60";
    
    // 녹은 양에 비례하여 물이 진한 갈색으로 변함
    water.style.backgroundColor = activeColor;
  } else {
    feedbackText.innerText = `⚠️ 더 이상 녹지 못하고 바닥에 가라앉았습니다.`;
    feedbackText.style.color = "#e74c3c";
    
    // 포화 상태이므로 현재 온도에서 도달할 수 있는 가장 진한 색상 유지
    let maxIntensity = (maxSolubility / 250) * 0.85;
    water.style.backgroundColor = `rgba(120, 60, 20, ${maxIntensity + 0.05})`;
  }

  // 바닥에 쌓이는 입자의 높이 시각화
  let pileHeight = (undissolved / 250) * 80; 
  solutePile.style.height = pileHeight + "px";
}

// 초기화 구동
updateSimulation();