const result = document.getElementById('result');
const message = document.getElementById('message');

//保存したスコアを取得
const score = Number(sessionStorage.getItem('score'));

const detail1 = document.getElementById('detail1');
const detail2 = document.getElementById('detail2');
const detail3 = document.getElementById('detail3');
const detail4 = document.getElementById('detail4');
const detail5 = document.getElementById('detail5');

//配列を取り出す
const answers = JSON.parse(sessionStorage.getItem('answers'));

//スコアを表示
result.textContent = score + '/5';

//スコアごとにコメントを表示
if (score === 5) {
    message.textContent = '完璧！すごい！全問正解です👏';
}
else if (score === 4) {
    message.textContent = 'あと一歩！かなり理解できています👍';
}
else if (score === 3) {
    message.textContent = 'まずまず！';
}
else if (score === 2) {
    message.textContent = 'もう少し！';
}
else if (score === 1) {
    message.textContent = 'がんばった！';
}
else {
    message.textContent = 'ドンマイ！';
}

for (let i = 0; i < answers.length; i++) {
    details.innerHTML += '<div>' + (i+1) + '問目：' + answers[i] + '<div>';
} 

/*detail1.textContent = '1問目：' + answers[0] ;
detail2.textContent = '2問目：' + answers[1] ;
detail3.textContent = '3問目：' + answers[2] ;
detail4.textContent = '4問目：' + answers[3] ;
detail5.textContent = '5問目：' + answers[4] ;*/

const again =document.getElementById('again');

again.addEventListener('click', function() {
    location.href='quiz.html';
})