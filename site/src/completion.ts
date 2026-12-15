// Only suggest destinations present in this build, so drafts stay local.
export function setupCompletion(input: HTMLInputElement, dirs: Set<string>,
  files: Map<string,string>, routes: Map<string,string>, resolvePath: (path:string)=>string) {
  const panel = document.querySelector<HTMLElement>('.suggestions')!;
  const commands = ['help','pwd','ls','cd','cat','clear','whoami','history','tree','scan','theme', ...routes.keys()];
  const takesArgument = ['cat','cd','ls','theme'];

  function matches() {
    const line = input.value.trimStart();
    if (!line) return [];
    const [cmd,arg,...rest] = line.split(/\s+/);
    if (arg === undefined) {
      return commands.filter(name=>name.startsWith(cmd) && name!==cmd)
        .map(name=>name+(takesArgument.includes(name)?' ':''));
    }
    if (rest.length || !takesArgument.includes(cmd)) return [];
    if (cmd==='theme') return ['ascii','original'].filter(t=>t.startsWith(arg) && t!==arg).map(t=>'theme '+t);

    const base = arg.slice(0,arg.lastIndexOf('/')+1);
    const dir = resolvePath(base || '.');
    const prefix = dir==='/' ? '/' : dir+'/';
    const paths = [...dirs].filter(p=>p!==dir);
    if (cmd!=='cd') paths.push(...files.keys());
    const options = paths.filter(p=>p.startsWith(prefix) && !p.slice(prefix.length).includes('/'))
      .map(p=>base+p.slice(prefix.length)+(dirs.has(p)?'/':''));
    if (!base && dir!=='/') options.push('../');
    if (arg==='~') options.push('~/');
    if (cmd==='ls' && arg==='-' && dir==='/') options.push('-a');
    return options.filter(p=>p.startsWith(arg) && p!==arg).map(p=>cmd+' '+p);
  }

  function accept(line:string) {
    input.value=line;
    input.focus();
    input.setSelectionRange(line.length,line.length);
    render();
  }
  function render() {
    panel.replaceChildren();
    for (const match of matches().slice(0,6)) {
      const button = document.createElement('button');
      button.type='button';
      button.textContent=match.trim();
      button.addEventListener('click',()=>accept(match));
      panel.append(button);
    }
  }
  input.addEventListener('input', render);
  input.addEventListener('keydown', event=>{
    if (event.key!=='Tab' || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey ||
        event.isComposing || input.selectionStart!==input.value.length) return;
    const choices=matches();
    if (!choices.length) return;
    let common=choices[0];
    while (!choices.every(choice=>choice.startsWith(common))) common=common.slice(0,-1);
    // If there's no more common text, normal Tab moves through the choices.
    if (common.length<=input.value.trimStart().length) return;
    event.preventDefault();
    accept(common);
  });
  return render;
}
