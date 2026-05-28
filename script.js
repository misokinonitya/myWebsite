// ボタンをクリックしたときのアクション
document.getElementById('action-btn').addEventListener('click', () => {
    alert('ボタンがクリックされました！ここからAboutセクションへスクロールさせたりできます。');
    
    // スムーズスクロールの例
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});