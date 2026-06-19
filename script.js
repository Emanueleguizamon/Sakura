const loader=document.getElementById('introLoader');const video=document.getElementById('introVideo');const skip=document.getElementById('skipIntro');function hideIntro(){loader?.classList.add('hide');setTimeout(()=>loader?.remove(),900)}video?.addEventListener('ended',hideIntro);skip?.addEventListener('click',hideIntro);setTimeout(hideIntro,6500);
document.getElementById('menuToggle')?.addEventListener('click',()=>document.getElementById('mainNav')?.classList.toggle('open'));
const io=new IntersectionObserver((entries)=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.15});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const characterData={
  kaito:{name:'Kaito',role:'Aozora High School',image:'assets/characters/kaito.png',theme:'theme-kaito',description:'Un estudiante reservado que intenta comenzar de nuevo en Aozora High School. Aunque parece distante, su pasado guarda recuerdos que aún no está preparado para enfrentar.',facts:['Curso: 2-B','Intereses: Literatura, básquet'],quote:'“Algunas cosas se olvidan. Otras simplemente esperan.”'},
  hina:{name:'Hina',role:'Club de Literatura',image:'assets/characters/hina.png',theme:'theme-hina',description:'Amante de la literatura y de las historias capaces de cambiar vidas. Su energía y optimismo contrastan con el silencio de Kaito.',facts:['Curso: 2-B','Club: Literatura'],quote:'“Los libros siempre encuentran a la persona correcta.”'},
  ren:{name:'Ren',role:'Club de Baloncesto',image:'assets/characters/ren-new.webp',theme:'theme-ren',description:'Alegre, impulsivo y apasionado por el básquet. Ren se niega a dejar que los demás enfrenten sus problemas solos.',facts:['Curso: 2-B','Club: Baloncesto','Intereses: Deportes'],quote:'“No pienso dejar que te quedes solo.”'},
  yuki:{name:'Yuki',role:'Recuerdos',image:'assets/characters/yuki.png',theme:'theme-yuki',description:'Una presencia ligada a recuerdos que parecían perdidos. Su aparición traerá preguntas que Kaito ya no podrá ignorar.',facts:['Curso: 2-B','Intereses: Por definir'],quote:'“A veces los recuerdos vuelven con el viento.”'}
};
const stage=document.getElementById('characterStage');
const characterImage=document.getElementById('characterImage');
const characterName=document.getElementById('characterName');
const characterRole=document.getElementById('characterRole');
const characterDescription=document.getElementById('characterDescription');
const characterQuote=document.getElementById('characterQuote');
const characterFacts=document.getElementById('characterFacts');
document.querySelectorAll('.character-tab').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const key=btn.dataset.character;const data=characterData[key];if(!data||!stage)return;
    document.querySelectorAll('.character-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    stage.classList.add('is-changing');
    setTimeout(()=>{
      stage.className='character-stage '+data.theme;
      characterImage.src=data.image;characterImage.alt=data.name;characterName.textContent=data.name;characterRole.textContent=data.role;characterDescription.textContent=data.description;characterQuote.textContent=data.quote;if(characterFacts){characterFacts.innerHTML=(data.facts||[]).map(f=>`<li>${f}</li>`).join('');}
    },180);
    setTimeout(()=>stage.classList.remove('is-changing'),360);
  });
});

// Idiomas ES / EN / JP
const siteTranslations = {
  es: {
    skipIntro:'Saltar intro', menuOpen:'Abrir menú', navInicio:'Inicio', navHistoria:'Historia', navPersonajes:'Personajes', navAozora:'Aozora High', navTomos:'Tomos', navGaleria:'Galería', navMultimedia:'Multimedia', navAutor:'Autor',
    heroAvailable:'Ya disponible', heroTitle:'Tomos 1 y 2 disponibles', heroText:'Lee online los primeros dos tomos de <strong>桜が落ちる前に</strong>.', btnReadNow:'Leer ahora', btnGallery:'Ver galería', btnCharacters:'Personajes', btnReadOnline:'Leer online',
    newGallery:'Nueva galería disponible', keyVisualTitle:'Key Visual Oficial', keyVisualText:'Explora ilustraciones exclusivas de Kaito, Hina, Ren y Yuki.',
    storyEyebrow:'Historia', storyTitle:'El primer día que no quería llegar', storyP1:'Kaito llega a <strong>Aozora High School</strong> decidido a pasar desapercibido. Para él, el primer día de clases no significa emoción ni nuevos comienzos: significa repetir una rutina que ya conoce demasiado bien.', storyP2:'Pero todo cambia cuando una clase de literatura lo cruza con <strong>Hina</strong>, una chica luminosa, impulsiva y obsesionada con Osamu Dazai. Entre libros, silencios incómodos y recuerdos que parecen no encajar, Kaito empieza a descubrir que su pasado no quedó tan lejos como creía.', storyP3:'En una escuela donde cada pétalo anuncia una despedida, algunas promesas todavía esperan ser recordadas.',
    castEyebrow:'Cast principal', charactersTitle:'Personajes', charactersIntro:'Conocé a los protagonistas de <strong>桜が落ちる前に</strong> a través de sus escenarios, frases y recuerdos.',
    universeEyebrow:'Universo', aozoraTitle:'Aozora High School', aozoraIntro:'Explorá las locaciones principales del universo: la escuela, los lugares íntimos de Kaito y los escenarios donde nacen los recuerdos.',
    mangaEyebrow:'Manga', volumesTitle:'Tomos', volume1Subtitle:'<strong>El primer día que no quería llegar</strong>', volume1Status:'Estado: Disponible · 24 páginas', volume2Subtitle:'<strong>El segundo día</strong>', volume2Status:'Estado: Nuevo · Disponible · 19 páginas', btnDownload:'Descargar PDF', inProduction:'En producción',
    projectEyebrow:'Proyecto en desarrollo', projectTitle:'Tomos 1 y 2 disponibles ahora', projectText:'El Tomo 1 definitivo y el Tomo 2 ya están disponibles para leer online.',
    galleryEyebrow:'Arte oficial', galleryTitle:'Galería Beta 2.2', galleryIntro:'Nueva selección visual con portadas actualizadas y ambos tomos disponibles.',
    videoEyebrow:'Video', multimediaTitle:'Multimedia', authorEyebrow:'Sobre el autor', authorText:'Creador de <em>桜が落ちる前に — Cuando las Hojas de Cerezo Caen</em>.', studioText:'Estudio & Editorial independiente.', subtitle:'Cuando las Hojas de Cerezo Caen', footerSmall:'Official Website Beta 2.2 · © 2026 Emanuel Leguizamon · Mochi Studios'
  },
  en: {
    skipIntro:'Skip intro', menuOpen:'Open menu', navInicio:'Home', navHistoria:'Story', navPersonajes:'Characters', navAozora:'Aozora High', navTomos:'Volumes', navGaleria:'Gallery', navMultimedia:'Multimedia', navAutor:'Author',
    heroAvailable:'Now available', heroTitle:'Volumes 1 and 2 available', heroText:'Read the first two volumes of <strong>桜が落ちる前に</strong> online.', btnReadNow:'Read now', btnGallery:'View gallery', btnCharacters:'Characters', btnReadOnline:'Read online',
    newGallery:'New gallery available', keyVisualTitle:'Official Key Visual', keyVisualText:'Explore exclusive illustrations of Kaito, Hina, Ren and Yuki.',
    storyEyebrow:'Story', storyTitle:'The first day that never should have arrived', storyP1:'Kaito arrives at <strong>Aozora High School</strong> determined to go unnoticed. To him, the first day of class does not mean excitement or new beginnings: it means repeating a routine he already knows too well.', storyP2:'Everything changes when literature class leads him to <strong>Hina</strong>, a bright, impulsive girl obsessed with Osamu Dazai. Between books, awkward silences and memories that do not quite fit, Kaito begins to discover that his past is not as far away as he believed.', storyP3:'In a school where every petal signals a farewell, some promises are still waiting to be remembered.',
    castEyebrow:'Main cast', charactersTitle:'Characters', charactersIntro:'Meet the protagonists of <strong>桜が落ちる前に</strong> through their places, quotes and memories.',
    universeEyebrow:'Universe', aozoraTitle:'Aozora High School', aozoraIntro:'Explore the main locations of this world: the school, Kaito’s personal spaces and the places where memories are born.',
    mangaEyebrow:'Manga', volumesTitle:'Volumes', volume1Subtitle:'<strong>The first day that never should have arrived</strong>', volume1Status:'Status: Available · 24 pages', volume2Subtitle:'<strong>The second day</strong>', volume2Status:'Status: New · Available · 19 pages', btnDownload:'Download PDF', inProduction:'In production',
    projectEyebrow:'Project in development', projectTitle:'Volumes 1 and 2 available now', projectText:'The definitive Volume 1 and Volume 2 are now available to read online.',
    galleryEyebrow:'Official art', galleryTitle:'Gallery Beta 2.2', galleryIntro:'New visual selection with updated covers and both volumes available.',
    videoEyebrow:'Video', multimediaTitle:'Multimedia', authorEyebrow:'About the author', authorText:'Creator of <em>桜が落ちる前に — When the Cherry Blossom Leaves Fall</em>.', studioText:'Independent studio & publishing label.', subtitle:'When the Cherry Blossom Leaves Fall', footerSmall:'Official Website Beta 2.2 · © 2026 Emanuel Leguizamon · Mochi Studios'
  },
  jp: {
    skipIntro:'イントロをスキップ', menuOpen:'メニューを開く', navInicio:'ホーム', navHistoria:'物語', navPersonajes:'キャラクター', navAozora:'青空高校', navTomos:'巻', navGaleria:'ギャラリー', navMultimedia:'映像', navAutor:'作者',
    heroAvailable:'公開中', heroTitle:'第1巻・第2巻 公開中', heroText:'<strong>桜が落ちる前に</strong> 第1巻と第2巻をオンラインで読む。', btnReadNow:'今すぐ読む', btnGallery:'ギャラリーを見る', btnCharacters:'キャラクター', btnReadOnline:'オンラインで読む',
    newGallery:'新ギャラリー公開', keyVisualTitle:'公式キービジュアル', keyVisualText:'カイト、ヒナ、レン、ユキの公式イラストを楽しめます。',
    storyEyebrow:'物語', storyTitle:'来てほしくなかった最初の日', storyP1:'カイトは目立たずに過ごすため、<strong>青空高校</strong>へやって来る。彼にとって新学期は希望ではなく、よく知っている日常の繰り返しだった。', storyP2:'しかし文学の授業で、太宰治を愛する明るくまっすぐな少女 <strong>ヒナ</strong> と出会ったことで、すべてが少しずつ変わり始める。本と沈黙、そして噛み合わない記憶の中で、カイトは過去が遠くへ消えたわけではないと知っていく。', storyP3:'桜の花びらが別れを告げる学校で、いくつかの約束はまだ思い出される時を待っている。',
    castEyebrow:'メインキャスト', charactersTitle:'キャラクター', charactersIntro:'舞台、言葉、記憶を通して <strong>桜が落ちる前に</strong> の主人公たちを紹介します。',
    universeEyebrow:'世界観', aozoraTitle:'青空高校', aozoraIntro:'学校、カイトの私的な場所、そして記憶が生まれる舞台を巡ります。',
    mangaEyebrow:'マンガ', volumesTitle:'巻', volume1Subtitle:'<strong>来てほしくなかった最初の日</strong>', volume1Status:'状態：公開中 · 24ページ', volume2Subtitle:'<strong>二日目</strong>', volume2Status:'状態：新巻 · 公開中 · 19ページ', btnDownload:'PDFダウンロード', inProduction:'制作中',
    projectEyebrow:'制作進行中', projectTitle:'第1巻・第2巻 公開中', projectText:'完全版第1巻と第2巻をオンラインで読むことができます。',
    galleryEyebrow:'公式アート', galleryTitle:'ギャラリー Beta 2.2', galleryIntro:'最新の表紙と第1巻・第2巻を含む新しいビジュアルセレクション。',
    videoEyebrow:'映像', multimediaTitle:'マルチメディア', authorEyebrow:'作者について', authorText:'<em>桜が落ちる前に — Cuando las Hojas de Cerezo Caen</em> の作者。', studioText:'インディペンデントな制作スタジオ兼出版社。', subtitle:'Cuando las Hojas de Cerezo Caen', footerSmall:'Official Website Beta 2.2 · © 2026 Emanuel Leguizamon · Mochi Studios'
  }
};

const characterTranslations={
  es:{
    kaito:{description:'Un estudiante reservado que intenta comenzar de nuevo en Aozora High School. Aunque parece distante, su pasado guarda recuerdos que aún no está preparado para enfrentar.',facts:['Curso: 2-B','Intereses: Literatura, básquet'],quote:'“Algunas cosas se olvidan. Otras simplemente esperan.”'},
    hina:{description:'Amante de la literatura y de las historias capaces de cambiar vidas. Su energía y optimismo contrastan con el silencio de Kaito.',facts:['Curso: 2-B','Club: Literatura'],quote:'“Los libros siempre encuentran a la persona correcta.”'},
    ren:{description:'Alegre, impulsivo y apasionado por el básquet. Ren se niega a dejar que los demás enfrenten sus problemas solos.',facts:['Curso: 2-B','Club: Baloncesto','Intereses: Deportes'],quote:'“No pienso dejar que te quedes solo.”'},
    yuki:{description:'Una presencia ligada a recuerdos que parecían perdidos. Su aparición traerá preguntas que Kaito ya no podrá ignorar.',facts:['Curso: 2-B','Intereses: Por definir'],quote:'“A veces los recuerdos vuelven con el viento.”'}
  },
  en:{
    kaito:{description:'A reserved student trying to start over at Aozora High School. Although he seems distant, his past holds memories he is not ready to face.',facts:['Class: 2-B','Interests: Literature, basketball'],quote:'“Some things are forgotten. Others simply wait.”'},
    hina:{description:'A lover of literature and stories that can change lives. Her energy and optimism contrast with Kaito’s silence.',facts:['Class: 2-B','Club: Literature'],quote:'“Books always find the right person.”'},
    ren:{description:'Cheerful, impulsive and passionate about basketball. Ren refuses to let others face their problems alone.',facts:['Class: 2-B','Club: Basketball','Interests: Sports'],quote:'“I’m not letting you stay alone.”'},
    yuki:{description:'A presence tied to memories that seemed lost. Her arrival will bring questions Kaito can no longer ignore.',facts:['Class: 2-B','Interests: To be revealed'],quote:'“Sometimes memories return with the wind.”'}
  },
  jp:{
    kaito:{description:'青空高校でやり直そうとする寡黙な生徒。距離を置いているように見えるが、向き合う準備のできていない記憶を抱えている。',facts:['クラス：2-B','興味：文学、バスケットボール'],quote:'「忘れたものもある。けれど、ただ待っているものもある。」'},
    hina:{description:'人生を変える物語を信じる文学好きの少女。彼女の明るさと前向きさは、カイトの沈黙と対照的に輝く。',facts:['クラス：2-B','部活：文学部'],quote:'「本は、きっと必要な人のところへ届く。」'},
    ren:{description:'明るく衝動的で、バスケットボールに情熱を注ぐ少年。レンは誰かを一人で悩ませることを嫌う。',facts:['クラス：2-B','部活：バスケットボール部','興味：スポーツ'],quote:'「お前を一人にはしない。」'},
    yuki:{description:'失われたはずの記憶に結びついた存在。彼女の登場は、カイトがもう目をそらせない問いを連れてくる。',facts:['クラス：2-B','興味：未公開'],quote:'「記憶は、ときどき風と一緒に戻ってくる。」'}
  }
};

function applyLanguage(lang){
  const pack=siteTranslations[lang]||siteTranslations.es;
  document.documentElement.lang=lang==='jp'?'ja':lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(pack[key])el.innerHTML=pack[key];});
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{const key=el.dataset.i18nAria;if(pack[key])el.setAttribute('aria-label',pack[key]);});
  document.querySelectorAll('[data-lang]').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===lang));
  const cpack=characterTranslations[lang]||characterTranslations.es;
  Object.keys(cpack).forEach(key=>{Object.assign(characterData[key],cpack[key]);});
  const active=document.querySelector('.character-tab.active')?.dataset.character||'kaito';
  const data=characterData[active];
  if(data&&characterDescription){characterDescription.textContent=data.description;characterQuote.textContent=data.quote;characterFacts.innerHTML=(data.facts||[]).map(f=>`<li>${f}</li>`).join('');}
  localStorage.setItem('sakura-lang',lang);
}

document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>applyLanguage(btn.dataset.lang)));
applyLanguage(localStorage.getItem('sakura-lang')||'es');
