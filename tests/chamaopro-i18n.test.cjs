const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,'../fazja-preview',file),'utf8');
const moduleUrl = source => 'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
(async () => {
  const {detectLanguage,resolveLanguage,translate,readPreference,savePreference,languages} = await import(moduleUrl(read('i18n.js').replace('./i18n-catalog.js',moduleUrl(read('i18n-catalog.js')))));
  for (const [locale, expected] of [['pt-BR','pt-PT'],['en-US','en'],['es-MX','es'],['fr-CA','fr'],['de-AT','de'],['ja-JP','pt-PT']]) {
    assert.equal(detectLanguage([locale]),expected);
  }
  assert.equal(detectLanguage(['ja-JP','en-GB']),'en');
  assert.equal(resolveLanguage('fr',['en-GB']),'fr');
  assert.equal(resolveLanguage('auto',['en-GB']),'en');
  assert.equal(resolveLanguage('unsupported',['de-DE']),'de');
  for (const code of Object.keys(languages)) {
    assert.equal(translate('Chama O Pro',code),'Chama O Pro');
    assert.equal(translate('Um nome de utilizador qualquer',code),'Um nome de utilizador qualquer');
    assert.ok(translate('Procurar',code));
  }
  assert.equal(translate('Procurar','en'),'Search');
  assert.equal(translate('Procurar','de'),'Suchen');
  const storage = new Map();
  global.localStorage = {getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  assert.equal(readPreference(),'auto');
  assert.equal(savePreference('es'),true);
  assert.equal(readPreference(),'es');
  assert.equal(savePreference('xx'),false);
  assert.equal(readPreference(),'es');
  assert.equal(savePreference('auto'),true);
  assert.equal(readPreference(),'auto');
  console.log('Language detection, browser preference, manual override and translations OK.');
})().catch(err=>{console.error(err);process.exitCode=1;});
