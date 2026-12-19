const QUESTIONS = [
  { q:'شو اختصار HTML؟', o:['لغة ترميز النص التشعبي','لغة برمجة قواعد بيانات','نظام تشغيل','متصفح ويب'], a:0 },
  { q:'أي وسم بعمل رابط بصفحة الويب؟', o:['<link>','<a>','<href>','<url>'], a:1 },
  { q:'شو وظيفة CSS؟', o:['تخزين البيانات','تنسيق وتصميم الصفحة','تشغيل السيرفر','حماية الموقع'], a:1 },
  { q:'كيف منعرّف متغير ثابت بجافاسكريبت؟', o:['var','let','const','static'], a:2 },
  { q:'شو نتيجة 2 + "2" بجافاسكريبت؟', o:['4','"22"','خطأ','NaN'], a:1 },
  { q:'أي لغة بتشتغل على تطبيقات أندرويد؟', o:['Java','PHP','Ruby','Swift فقط'], a:0 },
  { q:'شو معنى API؟', o:['واجهة برمجة التطبيقات','صفحة ويب','قاعدة بيانات','مكتبة صور'], a:0 },
  { q:'أي رمز للتعليق بسطر واحد بجافا؟', o:['#','//','<!--','**'], a:1 },
  { q:'شو بنستخدم Git؟', o:['تصميم الصور','إدارة نسخ الكود','تشغيل الألعاب','تحرير الفيديو'], a:1 },
  { q:'كم بتساوي 10 % 3؟', o:['3','0','1','10'], a:2 }
];
let index = 0, score = 0;
const quiz = document.getElementById('quiz'), bar = document.getElementById('bar');
function show() {
  bar.style.width = (index / QUESTIONS.length * 100) + '%';
  if (index >= QUESTIONS.length) {
    const msg = score >= 8 ? 'ممتاز! إنت جاهز تصير محترف 🏆' :
                score >= 5 ? 'جيد! كمّل تعلّم وبتوصل 💪' : 'بداية طيبة، جرّب مرة ثانية 🌱';
    quiz.innerHTML = '<div class="big">' + score + ' / ' + QUESTIONS.length + '</div>' +
      '<p>' + msg + '</p><button class="main" onclick="location.reload()">العب مرة ثانية</button>';
    return;
  }
  const item = QUESTIONS[index];
  quiz.innerHTML = '<div class="q">' + (index+1) + '. ' + item.q + '</div>';
  item.o.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt'; btn.textContent = text;
    btn.onclick = () => {
      if (i === item.a) { score++; btn.classList.add('right'); }
      else {
        btn.classList.add('wrong');
        quiz.children[item.a + 1].classList.add('right');
      }
      [...quiz.querySelectorAll('.opt')].forEach(b => b.disabled = true);
      setTimeout(() => { index++; show(); }, 900);
    };
    quiz.appendChild(btn);
  });
}
show();
