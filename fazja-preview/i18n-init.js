import { getLanguage, languages, readPreference, savePreference, t } from './i18n.js';
const language = getLanguage();
document.documentElement.lang = language;
// Only localise the initial static document. No global MutationObserver, no
// modification of messages, profiles, search input, database fields or form values.
function localiseStatic(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest('script,style,svg,datalist,textarea,[data-no-translate]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  let node;
  while ((node = walker.nextNode())) {
    const original = node.nodeValue.trim();
    const translated = t(original,language);
    if (translated !== original) node.nodeValue = node.nodeValue.replace(original,translated);
  }
  for (const el of root.querySelectorAll('[placeholder],[aria-label],[alt],[title]')) {
    if (el.closest('[data-no-translate]')) continue;
    for (const attr of ['placeholder','aria-label','alt','title']) {
      if (el.hasAttribute(attr)) el.setAttribute(attr,t(el.getAttribute(attr),language));
    }
  }
}
localiseStatic(document.body);
const slogan = t('Precisas. Encontras. Está feito.',language);
document.title = 'Chama O Pro | '+slogan;
document.querySelector('meta[name=description]')?.setAttribute('content','Chama O Pro. '+slogan);
const selector = document.getElementById('copLanguage');
if (selector) {
  selector.setAttribute('aria-label', t('Idioma',language));
  selector.append(new Option(t('Automático',language),'auto'));
  for (const [code,label] of Object.entries(languages)) selector.append(new Option(label,code));
  selector.value = readPreference();
  selector.addEventListener('change',()=>{
    if (savePreference(selector.value)) window.location.reload();
    else selector.value = readPreference();
  });
}
