// Optional extended investigation. The generator embeds this in the offline page.
function mountInquiry() {
  const task = data.inquiry;
  const work = state.inquiry ||= {hypothesis:'', drafts:{}, accounts:[], revision:null, transfer:null};
  const main = map.parentElement;
  function element(tag, text) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    return el;
  }
  function form(title, caption) {
    const el = element('form');
    el.append(element('h2', title));
    if (caption) el.append(element('p', caption));
    return el;
  }
  function field(parent, prompt, key, fixed='') {
    const label = element('label', prompt);
    const input = element('textarea');
    input.required = true;
    input.maxLength = 2500;
    input.value = fixed || work.drafts[key] || '';
    input.oninput = () => { work.drafts[key] = input.value; save(); };
    label.append(input);
    parent.append(label);
    return input;
  }
  function button(parent, text) {
    const el = element('button', text);
    parent.append(el);
    return el;
  }
  function sourceSelect(parent, name, key, fixed='') {
    const label = element('label', name);
    const select = element('select');
    select.required = true;
    select.id = 'inquiry-'+key;label.htmlFor=select.id;
    select.add(new Option('Select a collected record', ''));
    for (const stop of data.stops.filter(s => state.found.includes(s.id))) {
      select.add(new Option(stop.place + ' · ' + stop.source, stop.id));
    }
    select.value = fixed || work.drafts[key] || '';
    select.onchange = () => {work.drafts[key] = select.value; save();};
    parent.append(label,select);return select;
  }
  const opening = form('Before you investigate', task.opening);
  main.insertBefore(opening, map);
  const hypothesis = field(opening, 'My initial explanation', 'opening', work.hypothesis);
  const commit = button(opening, 'Record hypothesis and enter the map');
  const journal = byId('journal').closest('details');
  const workspace = element('section');
  byId('decision').after(workspace);

  function perspective() {
    const saved = work.accounts[0];
    const el = form('Two accounts of the evidence');
    const first = field(el, task.witness, 'witness', saved?.witness);
    const sources = task.sources || {};
    const a = sourceSelect(el, sources.first?.label || 'Source for the first account', 'firstSource', saved?.firstSource);
    const second = field(el, task.investigator, 'investigator', saved?.investigator);
    const b = sourceSelect(el, sources.second?.label || 'Source for the second account', 'secondSource', saved?.secondSource);
    const status = element('p');status.setAttribute('role','status');
    if (saved) {
      for (const input of [first,second]) input.readOnly = true;
      for (const select of [a,b]) select.disabled = true;
      return el;
    }
    button(el,'Save both accounts');el.append(status);
    el.onsubmit = e => {
      e.preventDefault();
      if (a.value===b.value || !first.value.trim() || !second.value.trim()) {
        status.textContent='Write both accounts and choose a distinct source for each perspective.';return;
      }
      for (const [rule,select] of [[sources.first,a],[sources.second,b]]) {
        if (rule && !rule.accept.includes(select.value)) {
          status.textContent=rule.hint;select.focus();return;
        }
      }
      work.accounts.push({witness:first.value.trim(), investigator:second.value.trim(), firstSource:a.value, secondSource:b.value, at:Date.now()});
      save();render();workspace.querySelector('textarea:not([readonly])')?.focus();
    };
    return el;
  }

  function writtenStage(heading, context, prompt, key, action) {
    const saved = work[key];
    const el = form(heading,context);
    const input = field(el,prompt,key,saved?.answer);
    if (saved) {input.readOnly=true;return el;}
    button(el,action);
    el.onsubmit = e => {
      e.preventDefault();if (!input.value.trim()) return;
      work[key]={answer:input.value.trim(),at:Date.now()};
      save();render();const next=workspace.querySelector('textarea:not([readonly]),[role="status"]');next?.focus();
    };
    return el;
  }

  function render(){
    const entered = Boolean(work.hypothesis);
    map.hidden = journal.hidden = byId('progress').hidden = !entered;
    commit.hidden = hypothesis.readOnly = entered;
    workspace.replaceChildren();
    const successful = state.attempts.some(attempt => data.decision.options[Number(attempt.choice)]?.correct);
    if (!entered || !successful) return;
    workspace.append(perspective());
    if (!work.accounts.length) return;
    workspace.append(writtenStage('Review your interpretation', 'Your opening hypothesis: '+work.hypothesis, task.revision,'revision','Save my review'));
    if (!work.revision) return;
    workspace.append(writtenStage('Independent case',task.transferSource,task.transferQuestion,'transfer','Submit independent response'));
    if (work.transfer) {
      const note=element('p','Your first accounts, revision and independent response are saved for review. A reader can now assess the claim, the source and the link between them.');
      note.setAttribute('role','status');note.tabIndex=-1;workspace.append(note);
    }
  }
  opening.onsubmit=e=>{
    e.preventDefault();if(!hypothesis.value.trim())return;
    work.hypothesis=hypothesis.value.trim();save();render();map.focus();
  };
  byId('decision').addEventListener('submit',render);
  render();
}
mountInquiry();
