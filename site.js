/* Claude for Everyone · site behavior: lazy Drive previews + self-graded quiz */

/* Preview toggles: any .btn[data-preview] opens/closes an iframe pane inside its .mat card. */
document.addEventListener('click', function (e) {
  const btn = e.target.closest('[data-preview]');
  if (!btn) return;
  const mat = btn.closest('.mat');
  if (!mat) return;
  let pane = mat.querySelector('.preview-pane');
  if (!pane) {
    pane = document.createElement('div');
    pane.className = 'preview-pane';
    mat.appendChild(pane);
  }
  const isOpen = pane.classList.contains('open');
  if (isOpen) {
    pane.classList.remove('open');
    pane.innerHTML = '';
    btn.textContent = 'Preview';
  } else {
    pane.innerHTML = '<iframe src="https://drive.google.com/file/d/' + btn.dataset.preview +
      '/preview" allow="autoplay" loading="lazy" title="Document preview"></iframe>';
    pane.classList.add('open');
    btn.textContent = 'Close preview';
  }
});

/* Quiz: options carry data-ok="1" on the correct answer. One try per question; explanation reveals. */
(function () {
  let answered = 0, correct = 0;
  const total = document.querySelectorAll('.qq').length;
  document.addEventListener('click', function (e) {
    const opt = e.target.closest('.opt');
    if (!opt || opt.disabled) return;
    const qq = opt.closest('.qq');
    if (!qq || qq.dataset.done) return;
    qq.dataset.done = '1';
    answered++;
    const isRight = opt.dataset.ok === '1';
    if (isRight) correct++;
    qq.querySelectorAll('.opt').forEach(o => {
      o.disabled = true;
      if (o.dataset.ok === '1') o.classList.add('correct');
    });
    if (!isRight) opt.classList.add('wrong');
    const expl = qq.querySelector('.expl');
    if (expl) expl.classList.add('show');
    if (answered === total) {
      const bar = document.querySelector('.scorebar');
      if (bar) {
        bar.textContent = 'Your score: ' + correct + ' / ' + total +
          (correct === total ? ' · Level 0 is officially yours. Run the Build Self-Check, then bring a messy folder to Level 1.'
                             : ' · Each explanation names the video to rewatch. The quiz is one click away when you are ready to retry (reload the page).');
        bar.classList.add('show');
        bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  });
})();
