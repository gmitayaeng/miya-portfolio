// 公開前に公式リンクを設定。URLが不明なものは空欄にしてください。
const LINKS={
 kurova:"https://www.instagram.com/kurova_studio?fqnt=M3d4M3lkNjRhNnFr",
 music:"https://youtube.com/@miya.aiasmr?si=dSDNRF_6v-0zrczL",games:"https://gmitayaeng.github.io/-aya-breakout/",
 x:"https://x.com/gyamiiii_13",
 pixiv:"https://www.pixiv.net/users/130145765",
 instagram_kurova:"https://www.instagram.com/kurova_studio?fqnt=M3d4M3lkNjRhNnFr",
 youtube:"https://youtube.com/@miya.aiasmr?si=dSDNRF_6v-0zrczL",
 tiktok:"https://www.tiktok.com/@kashw3",
 suzuri:"https://suzuri.jp/Miya_1313",
 note:"https://note.com/fit_nerine8619"
};
document.querySelectorAll('[data-link]').forEach(el=>{const url=LINKS[el.dataset.link];if(url&&/^https:\/\/[^\s]+$/i.test(url)){el.href=url;el.target='_blank';el.rel='noopener noreferrer'}else{el.removeAttribute('href');el.title='リンク準備中';el.setAttribute('aria-disabled','true');if(el.classList.contains('go-link'))el.textContent=el.dataset.link==='miyakurumi'?'みやくるみ：リンク準備中':'KURØVA：リンク準備中'}});
