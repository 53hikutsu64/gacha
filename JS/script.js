

const randomChara = () => {
    //各ランクの配列を設定
    const star4 = ['17.gif', '18.gif'];
    const star3 = ['13.png', '14.png', '15.png', '16.png',];
    const star2 = ['01.png', '02.png', '03.png', '04.png', '05.png', '06.png'];
    const star1 = ['07.png', '08.png', '09.png', '10.png', '11.png', '12.png'];

    //排出率の設定
    const star1Ratio = 40;
    const star2Ratio = 70; //★１と★２(35%)の排出率を合わせた数字
    const star3Ratio = 95;
    const star4Ratio = 100;

    //各ランクに入ってるキャラの数
    const star4Total = 2;
    const star3Total = 4;
    const star2Total = 6;
    const star1Total = 6;
    //抽選結果を入れる空の配列を作成
    let character = [];

    //ガチャ３回
    for (let i = 1; i <= 3; i++) {
        //1~100までのランダムを作成
        let randomNum = Math.ceil(Math.random() * 100);

        //ランダムの結果によってランクを決める
        if (randomNum <= star1Ratio) {
            let star1Num = Math.floor(Math.random() * star1Total);
            character.push(star1[star1Num]);
        } else if (randomNum <= star2Ratio) {
            let star2Num = Math.floor(Math.random() * star2Total);
            character.push(star2[star2Num]);
        } else if (randomNum <= star3Ratio) {
            let star3Num = Math.floor(Math.random() * star3Total);
            character.push(star3[star3Num]);
        } else if (randomNum <= star4Ratio) {
            let star4Num = Math.floor(Math.random() * star4Total);
            character.push(star4[star4Num]);
        }
    }
    console.log(character);

    //結果をimg要素で表示
let result = character.map(charName => {
    // ファイル名からIDを取得 (例: '17.gif' -> '17')
    const charId = charName.split('.')[0];
    
    // テンプレート要素のHTMLを取得
    // id="desc-17" の要素を探し、その中身(.innerHTML)を取得するぞ！
    const templateElement = document.querySelector(`#desc-${charId}`);
    
    // 取得したHTML内容
    let descriptionHTML = '';
    if (templateElement) {
        descriptionHTML = templateElement.innerHTML;
    } else {
        descriptionHTML = `【${charId}】の解説テンプレートが見つからないぞ...！`;
    }
    
    // 新しいカスタム属性 data-tooltip-html にHTML内容をセット
    return `<img src="img/${charName}" alt="" data-tooltip-html="${descriptionHTML}">`;
}).join('');

//     let result = character.map(charName => {
//     // ファイル名からIDを取得 (例: '17.gif' -> '17')
//     const charId = charName.split('.')[0];
    
//     // マッピングから解説文を取得 (解説がなければデフォルト値を表示)
//     const description = charaDescriptions[charId] || `${charId} の詳しい解説は準備中だぞ！`;
    
//     // data-tooltipにセット
//     return `<img src="img/${charName}" alt="" data-tooltip="${description}">`;
// }).join('');

    const gachaDiv = document.querySelector('#gacha-img');
    
    // 【アニメーション開始】古い画像をフェードアウト
    gachaDiv.style.transition = 'all 0.3s ease'; 
    gachaDiv.style.opacity = '0';
    gachaDiv.style.transform = 'scale(0.8)';
    
    // 300ミリ秒（0.3秒）後に実行：DOMの更新と新しい画像のアニメーション開始
    setTimeout(() => {
        gachaDiv.innerHTML = result; // 3枚のimg要素を一括挿入
        
        const images = gachaDiv.querySelectorAll('img');
        
        // 親要素のスタイルをリセット
        gachaDiv.style.opacity = '1';
        gachaDiv.style.transform = 'scale(1)';

        images.forEach((img, index) => {
            // 初期状態はCSSで設定済みだが、念のためtransitionも再設定
            img.style.transition = 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
            
            // 時間差でフェードインさせる
            setTimeout(() => {
                img.style.opacity = '1';
                img.style.transform = 'scale(1)';
            }, index * 300); // 0.3秒ずつずらす
        });
        
    }, 300); 

    // ★ 重複していた行を削除: document.querySelector('#gacha-img').innerHTML =result;

}


// =======================================================
// モーダル機能の定義
// =======================================================

// モーダル要素の取得 (const宣言はファイルの先頭に移動してもいいが、このままでもOK)
const modal = document.querySelector('#info-modal');
const closeModalBtn = document.querySelector('#close-modal-btn');
const openModalBtn = document.querySelector('#open-modal-btn');


// モーダルを閉じる関数
const closeModal = () => {
    //  iマークの座標を取得
    const btnRect = openModalBtn.getBoundingClientRect();
    
    //  モーダルの中心座標を取得する（モーダルは画面全体に広がっているはずだぞ）
    const modalCenterX = window.innerWidth / 2;
    const modalCenterY = window.innerHeight / 2;

    //  iマークの中心座標を取得する
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // モーダルの中心からiマークの中心までの移動量（translateの目標値）を計算する！
    // モーダルの中心からiマークの中心までの相対座標なんだな！
    const translateX = btnCenterX - modalCenterX;
    const translateY = btnCenterY - modalCenterY;

    //  計算した座標をCSS変数としてモーダルに設定する
    modal.style.setProperty('--end-x', `${translateX}px`);
    modal.style.setProperty('--end-y', `${translateY}px`);

    // アニメーションを開始するためのクラスを追加する
    modal.classList.add('is-closing');
    
    // is-openクラスを削除することで、閉じるアニメーションが始まるぞ！
    modal.classList.remove('is-open');

    // アニメ終わった後にクラスを完全に削除する
    // CSSのtransition時間（0.5秒）よりも少し長く待つ
    setTimeout(() => {
        // is-closingを削除し、完全に非表示状態（opacity: 0; visibility: hidden;）を維持する
        modal.classList.remove('is-closing');
        
        // iマークを再表示
        openModalBtn.classList.add('is-visible');
    }, 550); // 0.5秒のアニメーションなので、550ms待つ
}

// モーダルを開く関数
const openModal = () => {
    modal.classList.add('is-open');
    openModalBtn.classList.remove('is-visible');
}


// イベントリスナーの設定
closeModalBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeModal();
    }
});

openModalBtn.addEventListener('click', openModal);

// =======================================================
// ツールチップ機能の定義
// =======================================================

// ツールチップ要素をbodyの↓に作成・追加する
const tooltip = document.createElement('div');
tooltip.id = 'tooltip';
document.body.appendChild(tooltip);

// ガチャ結果の画像要素を処理するための関数
// JS/script.js の setupTooltip 関数全体を置き換える

const setupTooltip = () => {
    const gachaImages = document.querySelectorAll('#gacha-img img');
    
    gachaImages.forEach(img => {
        // ★ data-tooltip-html から内容を取得する (改行や装飾に対応)
        const tooltipHTML = img.dataset.tooltipHtml; 
        if (!tooltipHTML) return;

        // --- 1. mouseenter (表示と内容設定) ---
        img.addEventListener('mouseenter', () => {
            tooltip.innerHTML = tooltipHTML; 
            tooltip.classList.add('is-visible'); 
        });
        
        // --- 2. mousemove (カーソル追従と位置判定) ★★★ ここが重要 ★★★
       img.addEventListener('mousemove', (e) => {
    
    // 画面サイズとカーソル座標を取得するぞ
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight; // 【追記】画面の高さを取得
    
    const mouseX = e.clientX;
    const mouseY = e.clientY;   // 【追記】カーソルのY座標を取得
    
    const halfScreenX = screenWidth / 2;
    const halfScreenY = screenHeight / 2; // 【追記】画面のY軸中央を判定

    // ツールチップの座標を設定（これは固定！）
    tooltip.style.left = `${mouseX}px`;
    tooltip.style.top = `${mouseY}px`;

    // ------------------------------------
    //  X軸 (左右) の判定ロジック
    // ------------------------------------
    let translateX;
    
    if (mouseX > halfScreenX) {
        // カーソルが右半分: ツールチップを左側に表示
        translateX = '-100%'; 
    } else {
        // カーソルが左半分: ツールチップを右側に表示 (15pxオフセット)
        translateX = '15px'; 
    }

    // ------------------------------------
    // Y軸 (上下) の判定ロジック 
    // ------------------------------------
    let translateY;
    
    if (mouseY > halfScreenY) {
        // カーソルが下半分: ツールチップを上側に表示
        translateY = '-100%'; 
    } else {
        // カーソルが上半分: ツールチップを下側に表示 (15pxオフセット)
        translateY = '15px'; 
    }
    
    // ------------------------------------
    //  座標を適用
    // ------------------------------------
    tooltip.style.transform = `translate(${translateX}, ${translateY})`;
});
        
        // ---  mouseleave (非表示) ---
        img.addEventListener('mouseleave', () => {
            tooltip.classList.remove('is-visible');
        });
        
        // --- モバイル（タップ）の処理 ---
        img.addEventListener('click', (e) => {
             e.stopPropagation();
             if (!tooltip.classList.contains('is-visible')) {
                 tooltip.innerHTML = tooltipHTML;
                 tooltip.classList.add('is-visible');
                 
                 const rect = img.getBoundingClientRect();
                 tooltip.style.left = `${rect.left + rect.width / 2}px`;
                 tooltip.style.top = `${rect.top - 10}px`; 
                 // モバイル表示は固定位置でOK
                 tooltip.style.transform = 'translate(-50%, -100%)'; 
             } else {
                 tooltip.classList.remove('is-visible');
             }
        });
    });
    
    // 画像以外の場所をタップしたらツールチップを非表示に
    document.addEventListener('click', () => {
         tooltip.classList.remove('is-visible');
    });
};


// =======================================================
// 統合された初期化とイベントリスナーの設定 
// =======================================================

// ページが完全に読み込まれた後の初期化処理をまとめる
document.addEventListener('DOMContentLoaded', () => {
    // ページを開いたときにモーダルを表示する
    if(modal) { // modal要素が存在するか確認
        modal.classList.add('is-open');
    }
    //  初期状態で存在する画像にツールチップを設定する
    setupTooltip(); 
});


// ガチャボタンのイベントリスナー
const btn = document.querySelector('#btn');
if(btn) { // btn要素が存在するか確認
    btn.addEventListener('click', () => {
        randomChara();
        // 最後の画像のアニメーションが終わるタイミングでツールチップ設定関数を呼び出す
        // 300ms(フェードアウト) + 3 * 300ms(画像アニメーション) = 1200ms
        setTimeout(setupTooltip, 1200); 
    });
}