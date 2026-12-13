const sourceTextEl = document.getElementById('sourceText');
const targetTextEl = document.getElementById('targetText');
const sourceLangEl = document.getElementById('sourceLang');
const targetLangEl = document.getElementById('targetLang');
const translateBtn = document.getElementById('translateBtn');

translateBtn.addEventListener('click', async () => {
    const text = sourceTextEl.value.trim();
    if (!text) {
        alert("请输入原文");
        return;
    }
    try {
        const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLangEl.value}&tl=${targetLangEl.value}&dt=t&q=${encodeURIComponent(text)}`);
        const data = await res.json();
        const result = data[0].map(item => item[0]).join('');
        targetTextEl.value = result;
    } catch (err) {
        targetTextEl.value = "翻译失败：接口无法访问";
        console.error(err);
    }
})
