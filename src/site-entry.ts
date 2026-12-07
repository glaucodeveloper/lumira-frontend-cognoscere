const params = new URLSearchParams(location.search);
const presentation = params.get('presentation');
const opensDemo = presentation === 'demo' || ['screen', 'part', 'role', 'theme'].some(key => params.has(key));

if (opensDemo || presentation === 'application') {
  document.getElementById('presentation')!.hidden = true;
  document.getElementById('app')!.hidden = false;
  void import('./componenting-demo-lab');
} else {
  void import('./presentation-diagrams').catch(error => console.error('Diagramas Lumira indisponíveis.', error));
}
