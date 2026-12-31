export function initFaq(config) {
  const list = document.querySelector('#faq-list');
  const duration = config.levels.map(level => `${level.id}: ${level.duration}`).join('، ');
  const times = config.slots.map(slot => `${slot.label}: ${slot.time}`).join('، ');
  const questions = [
    ['هل يمكنني التسجيل دون معرفة أي شيء عن الألمانية؟', 'نعم، يمكنك البدء من المستوى A1 إذا كنت مبتدئاً تماماً.'],
    ['هل يمكنني التسجيل مباشرة في B1 أو B2؟', 'نعم، إذا كان مستواك مناسباً. يمكنك إجراء اختبار تحديد المستوى الأولي قبل التسجيل.'],
    ['كيف تتم الدراسة؟', 'تُقدّم جميع الدروس عبر الإنترنت. تُؤكّد تفاصيل الدخول عند التسجيل.'],
    ['كم تستغرق دراسة كل مستوى؟', `المدد التقديرية هي ${duration}.`],
    ['متى تكون الحصص؟', times],
    ['ماذا أفعل إذا فاتتني حصة؟', 'تواصل مع المدرّس لمعرفة خيارات متابعة الدرس والمواد المتاحة.'],
    ['هل أحتاج إلى جهاز خاص؟', 'تحتاج إلى اتصال بالإنترنت وجهاز يسمح لك بمتابعة الدرس والمشاركة. يُؤكّد الفريق تفاصيل المنصة عند التسجيل.'],
    ['هل تقدمون تحضيراً لامتحانات Goethe وtelc وÖSD؟', 'يتوفر التحضير من A1 إلى B1. اجتياز دورة TaleeQ لا يمنح شهادة امتحان رسمية من هذه الجهات.'],
    ['هل أحصل على شهادة؟', 'يتم توضيح نوع إثبات إتمام الدورة عند التسجيل. شهادات الامتحانات الرسمية تصدر عن الجهات المعنية.'],
    ['كيف يمكنني دفع رسوم الدورة؟', 'يتم إعلامك بطرق الدفع المتاحة عند تأكيد التسجيل.'],
    ['كيف أسجّل؟', 'اختر المستوى والوقت، ثم أرسل نموذج التسجيل. سنتصل بك لتأكيد التفاصيل.']
  ];
  for (const [question, answer] of questions) {
    const item = document.createElement('details');
    const summary = document.createElement('summary');
    const text = document.createElement('p');
    summary.textContent = question;
    text.textContent = answer;
    item.append(summary, text);
    list.append(item);
  }
}
