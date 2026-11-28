
'use strict';

const journey = document.querySelector('#journey');
const stages = JSON.parse(document.querySelector('#stage-data').textContent);
const stageControls = Array.from(journey.querySelectorAll('[data-stage]'));
const sheet = journey.querySelector('.ledger-sheet');
const fields = ['[data-party]','[data-stage-heading]','[data-stage-copy]','[data-stage-result]'].map(selector=>sheet.querySelector(selector));

function showStage(index){
  const values = stages[index];
  stageControls.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  fields.forEach((field,i)=>{field.textContent = values[i];});
  sheet.classList.remove('is-updated');
  requestAnimationFrame(()=>sheet.classList.add('is-updated'));
}

stageControls.forEach((button,index)=>{
  button.addEventListener('click',()=>showStage(index));
  button.addEventListener('keydown',event=>{
    const offsets = {ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1};
    if (!Object.hasOwn(offsets,event.key)) return;
    event.preventDefault();
    const next=(index + offsets[event.key] + stageControls.length) % stageControls.length;
    stageControls[next].focus();
    showStage(next);
  });
});

const credential = document.querySelector('#credential-form');
const report = document.querySelector('#credential-result');
const technicalCheck = report.querySelector('[data-check]');
const nextAction = report.querySelector('[data-next]');
const statuses = {
  valid:{
    check:'Подпись подтверждена. Удостоверение действует.',
    next:'Комиссия может сопоставить программу курса с требованиями принимающего вуза.'
  },
  revoked:{
    check:'Подпись верна. Издатель отозвал удостоверение.',
    next:'Запросите у университета новую версию документа.'
  },
  altered:{
    check:'Проверка целостности не прошла.',
    next:'Получите исходный файл и проверьте его повторно.'
  }
};
credential.addEventListener('submit',event=>{
  event.preventDefault();
  const choice = new FormData(credential).get('credential');
  if (!Object.hasOwn(statuses,choice)) return;
  report.dataset.state=choice;
  technicalCheck.textContent=statuses[choice].check;
  nextAction.textContent=statuses[choice].next;
});
credential.addEventListener('reset',()=>{
  delete report.dataset.state;
  technicalCheck.textContent='Ожидает запуска';
  nextAction.textContent='Появится после проверки.';
});

const quiz=document.querySelector('#learning-quiz');
const quizResult=document.querySelector('#quiz-result');
const questions=Array.from(quiz.querySelectorAll('fieldset'));
quiz.addEventListener('submit',event=>{
  event.preventDefault();
  const responses=new FormData(quiz);
  let answered=0;
  questions.forEach((question,index)=>{
    const correct=responses.get('q'+index)===question.dataset.answer;
    if (correct) answered++;
    const note=question.querySelector('.quiz-note');
    note.hidden=false;
    note.dataset.correct=String(correct);
  });
  quizResult.textContent='Верных ответов: '+answered+' из '+questions.length+'.';
});
quiz.addEventListener('reset',()=>{
  quizResult.textContent='';
  questions.forEach(question=>{question.querySelector('.quiz-note').hidden=true;});
});

for (const panel of document.querySelectorAll('details.outside-video')) {
  panel.addEventListener('toggle',()=>{
    const player=panel.querySelector('iframe');
    if (panel.open && !player.src) player.src=player.dataset.src;
  });
}
