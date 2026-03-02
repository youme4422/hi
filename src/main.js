const statusText = document.getElementById('status-text');
const actionButton = document.getElementById('primary-action');

const states = ['현재 상태: 대기 중', '현재 상태: 주문 접수', '현재 상태: 배달 중', '현재 상태: 배송 완료'];
let current = 0;

actionButton.addEventListener('click', () => {
  current = (current + 1) % states.length;
  statusText.textContent = states[current];
});
