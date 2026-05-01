const questions = [
    {
        text:'クライアントサイドのものを１つ選択してください',
        choices: ['PHP', 'CSS', 'Java'],
        answer:1
    },
    {
        text:'空要素を１つ選択してください',
        choices: ['ul', 'p', 'br'],
        answer:2
    },
    {
        text:'ボーダーの内側の余白を指定するプロパティを１つ選択してください',
        choices: ['margin', 'width', 'padding'],
        answer:2
    },
    {
        text:'true/falseのデータ型であるものを1つ選択してください',
        choices: ['論理型', '文字型', '数値型'],
        answer:0
    },
    {
        text:'HTML要素を子要素として末尾に追加するメソッドを1つ選択してください',
        choices: ['addEventListener()', 'createElement()', 'appendChild()'],
        answer:2
    }
];

//今何問めかを管理する。０は「最初の問題」から始めるため
let currentQuestion = 0;
//正解数を保存するため
let score =0;
//結果保存用の配列を追加
let answers =[];
//まだ回答していない状態
let answered = false;

const number = document.getElementById('number');
const question = document.getElementById('question');
const choices = document.getElementById('choices');
const result = document.getElementById('result');
const check = document.getElementById('check');
const next = document.getElementById('next');

//問題を表示する関数
function showQuestion() {
    //問題データ1問分を取り出す
    const quiz = questions[currentQuestion];

    //次へボタンを非アクティブに
    document.getElementById('next').disabled = true;

    // ○/〇を表示,${}は「この中はjavascriptとして計算してください」という意味
    number.textContent = `${currentQuestion + 1} / ${questions.length}`;
    //問題文を表示
    question.textContent = quiz.text;
    //選択肢を空にする
    choices.innerHTML ='';
    //各質問の選択肢の数分選択肢を作る
    for (let i = 0; i < quiz.choices.length; i++){
        //choicesにHTMLを作る。+=(今のものに足す)
        choices.innerHTML +=
        '<label>' +
        '<input type="radio" name="choice" value="'+i+'">' +
        quiz.choices[i] +
        '</label>';
    }
    //結果をリセット
    result.textContent = '';
    answered = false;
}

//「回答する」押したとき
check.addEventListener('click', function() {
    //選ばれているラジオボタンを取得
    const radios = document.getElementsByName('choice');

    //次へボタンをアクティブに
    document.getElementById('next').disabled = false;
    
    let selected = null;

    for (let i=0; i< radios.length; i++) {
        if(radios[i].checked) {
            selected = radios[i];
        }
    }

    if (selected === null) {
        result.textContent = '選択肢を選んでください';
        //処理終了
        return;
    }

    //選ばれたvalueを取り出して、数字に変えてanswerに入れる
    const answer = Number(selected.value);

    //正誤判定
    if(answer === questions[currentQuestion].answer) {
        result.textContent = '◎正解！';
        score++;
        answers[currentQuestion]='◎正解！';
    }
    else {
        result.textContent = '✕不正解';
        answers[currentQuestion] = '✕不正解';
    }
    console.log(answers);

    answered = true;
});

//「次へ」を押したとき
next.addEventListener('click', function() {
    if (answered === false) {
        result.textContent = '「回答する」を押してください';
        return;
    }

    currentQuestion++;

    // 最後の問題を超えたら結果ページに戻る
    if (currentQuestion >= questions.length) {
        //scoreはquiz.htmlの中だけの変数だから、スコアを保存しておく必要がある。
        //sessionStorageという保存箱にscoreという名前で実際に保存する値（score）をsetItem(保存する)という命令
        sessionStorage.setItem('score',score);
        sessionStorage.setItem('answers',JSON.stringify(answers));
        location.href='result.html';
        return;
    }

    showQuestion();
});

// 最初の問題を表示
showQuestion();