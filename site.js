document.addEventListener('DOMContentLoaded',()=>{const toggle=document.querySelector('.hamburger'),nav=document.querySelector('.navigation');if(toggle&&nav){toggle.addEventListener('click',()=>{const v=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',v?'true':'false');});}document.querySelectorAll('[data-map-address]').forEach(btn=>{btn.addEventListener('click',()=>{const area=btn.closest('.map-area');const address=btn.dataset.mapAddress;if(!area||!address)return;const iframe=document.createElement('iframe');iframe.loading='lazy';iframe.referrerPolicy='no-referrer-when-downgrade';iframe.title='Mapa interactivo de '+btn.dataset.mapName;iframe.src='https://www.google.com/maps?q='+encodeURIComponent(address)+'&output=embed';area.replaceChildren(iframe);});});});
document.addEventListener('DOMContentLoaded',()=>{const btn=document.getElementById('print-associado');if(btn)btn.addEventListener('click',()=>{const f=document.getElementById('associado-inscricao');if(!f)return; if(!f.reportValidity())return;window.print();});});

// SITE-02: deslocar automaticamente iniciativas terminadas para arquivo quando existir.
document.addEventListener('DOMContentLoaded',()=>{
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const part=key=>parts.find(x=>x.type===key)?.value||'';
  const today=part('year')+'-'+part('month')+'-'+part('day');
  const archive=document.getElementById('arquivo-eventos');
  document.querySelectorAll('.event-card[data-event-date]').forEach(card=>{
    const end=card.dataset.eventEnd||card.dataset.eventDate;
    if(end<today){
      if(archive){card.classList.add('event-archive');card.classList.remove('event-highlight');archive.appendChild(card);}
      else card.hidden=true;
    }
  });
  const upcoming=document.getElementById('proximos-eventos');
  if(upcoming&&!upcoming.querySelector('.event-card:not([hidden])')){
    const note=document.createElement('p');note.className='agenda-updated';note.textContent='De momento, não existem próximas iniciativas anunciadas nesta agenda.';upcoming.after(note);
  }
});

/* Agenda: quatro eventos mais próximos na página inicial; arquivo em ordem cronológica inversa. */
document.addEventListener('DOMContentLoaded',()=>{
  const upcoming=document.getElementById('proximos-eventos');
  if(upcoming?.dataset.homePreview){
    const limit=Number(upcoming.dataset.homePreview);
    const visible=[...upcoming.querySelectorAll('.event-card')].filter(el=>!el.hidden).sort((a,b)=>a.dataset.eventDate.localeCompare(b.dataset.eventDate));
    visible.forEach((el,i)=>{if(i>=limit)el.hidden=true});
  }
  const archive=document.getElementById('arquivo-eventos');
  if(archive){
    [...archive.querySelectorAll('.event-card')].sort((a,b)=>{
      const date=x=>x.querySelector('time')?.getAttribute('datetime')||x.dataset.eventDate||'';
      return date(b).localeCompare(date(a));
    }).forEach(el=>archive.appendChild(el));
  }
});

/* SITE-20: fotografia única, página a página. Só as fachadas podem repetir. */
document.addEventListener('DOMContentLoaded',()=>{
  const facade=/\/(?:sede_anai_fotografia_documental|oficina_idoso_foto_documental_utilizador)\.jpg$/;
  const page=decodeURI(location.pathname.split('/').pop()||'index.html');
  const media={
    'index.html':{
      hero:'assets/aprendizagem_ia.jpg',
      cards:['assets/acolhimento_ia.jpg','assets/convívio_ia.jpg',null,null]
    },
    'a-anai.html':{
      hero:'assets/sede_anai_fotografia_documental.jpg',
      cards:[null,'assets/oficina_ia.jpg',false,false,false,false]
    },
    'servicos-e-valencias.html':{
      hero:'assets/atividade_oficina_gerada_ia.webp',
      cards:[null,'assets/apoio_ia.jpg',false,false,false]
    },
    'centro-de-dia.html':{
      hero:'assets/acolhimento_ia.jpg',
      cards:[false,false,false,false,false,null]
    },
    'utl.html':{
      hero:'assets/media2026/src_01.webp',
      cards:['assets/aprendizagem_ia.jpg','assets/media2026/src_01.webp','assets/atividade_oficina_gerada_ia.webp','assets/media2026/src_02.webp','assets/media2026/src_06.webp','assets/media2026/src_07.webp']
    },
    'noticias-e-agenda.html':{
      hero:'assets/participacao_gerada_ia.webp',
      cards:[false,false,false]
    },
    'participar.html':{
      hero:'assets/participar/participar_banner.webp',
      cards:['assets/participar/participar_associados.webp','assets/participar/participar_voluntariado.webp','assets/participar/participar_donativos.webp','assets/participar/participar_parcerias.webp','assets/participar/participar_recrutamento.webp']
    }
  };
  const makeTextOnly=img=>{
    const card=img.closest('.card, .feature');
    if(card)card.classList.add('photo-text-only');
    img.remove();
  };
  const use= (img,target)=>{
    if(!img)return;
    const current=img.getAttribute('src')||'';
    if(target===null&&facade.test(current))return;
    if(target===false||!target){makeTextOnly(img);return;}
    if(target===current)return;
    // Não mostrar uma fotografia errada ou repetida durante o carregamento.
    img.removeAttribute('src');
    const card=img.closest('.card, .feature');
    card?.classList.add('photo-text-only');
    const check=new Image();
    check.onload=()=>{
      if(!img.isConnected)return;
      img.setAttribute('src',target);
      img.alt=img.alt.includes('Fachada')?img.alt:'Fotografia ou cartaz relativo ao conteúdo apresentado';
      card?.classList.remove('photo-text-only');
    };
    check.onerror=()=>{makeTextOnly(img)};
    check.src=target;
  };
  const cfg=media[page];
  if(cfg){
    use(document.querySelector('.hero > img'),cfg.hero);
    const cards=[...document.querySelectorAll('.card .card-img')];
    cards.forEach((img,i)=>{if(i<cfg.cards.length)use(img,cfg.cards[i]);});
  }
  const posters={
    'exposicao-gesto-move':['assets/media2026/src_04.webp','Cartaz da exposição O Gesto que nos Move'],
    'mercadinho-santo-antonio':['assets/media2026/src_28.webp','Cartaz do Mercadinho de Natal, Santo António dos Olivais'],
    'convivio-natalicio-utl':['assets/media2026/src_27.webp','Cartaz do Convívio Natalício da UTL'],
    'workshop-pintura-coimbrashopping':['assets/media2026/src_29.webp','Cartaz de iniciativas de Dezembro da ANAI'],
    'natal-ia':['assets/media2026/src_26.webp','Cartaz Natal com Inteligência Artificial'],
    'viagem-anual':['assets/media2026/src_05.webp','Cartaz Viagem Anual da UTL — Bernina Express'],
    'catedra-sousa-fernandes':['assets/media2026/src_25.webp','Cartaz Cátedra Sousa Fernandes — Rui Lobo'],
    
    'formacao-cuidara-de-mim':['assets/media2026/2026-11-11_quem_cuidara_de_mim.webp','Cartaz da formação Quem cuidará de mim?'],
    'encontro-pedro-vaz-serra':['assets/media2026/2026-11-04_encontro_pedro_vaz_serra.webp','Cartaz do encontro com Pedro Vaz Serra'],
    'viagem-irmania-caramulo':['assets/media2026/2026-10-30_viagem_irmania_caramulo.webp','Cartaz da viagem à Irmânia e ao Caramulo'],
    'abertura-utl-2026':['assets/media2026/2026-10-23_abertura_ano_letivo.webp','Cartaz da abertura do ano lectivo da UTL'],
    'encontro-cristina-figueiredo':['assets/media2026/2026-10-14_encontro_cristina_figueiredo.webp','Cartaz do encontro com Cristina Figueiredo'],
    'assembleia-geral':['assets/media2026/2026-11-26_convocatoria_assembleia_geral.webp','Convocatória da Assembleia Geral da ANAI'],
    'ceramica-natal':['assets/media2026/2026-12-08_19_workshop_ceramica_natal.webp','Cartaz do workshop de Cerâmica de Natal']
  };
  if(page==='noticias-e-agenda.html'){
    for(const [id,[src,alt]] of Object.entries(posters)){
      const article=document.getElementById(id);
      if(!article)continue;
      const test=new Image();
      test.onload=()=>{
        if(!article.isConnected)return;
        const anchor=document.createElement('a');
        anchor.href=src;anchor.target='_blank';anchor.rel='noopener';
        anchor.className='event-poster-link';anchor.setAttribute('aria-label','Abrir imagem: '+alt);
        const pic=document.createElement('img');pic.className='event-poster';pic.src=src;pic.alt=alt;pic.loading='lazy';
        anchor.appendChild(pic);article.insertBefore(anchor,article.firstElementChild);
      };
      test.src=src;
    }
  }
});

/* SITE-19: garantir ordenação cronológica na agenda e nos destaques. */
document.addEventListener('DOMContentLoaded',()=>{
  const listing=document.getElementById('proximos-eventos');
  if(!listing)return;
  [...listing.querySelectorAll('.event-card')]
    .sort((a,b)=>(a.dataset.eventDate||'').localeCompare(b.dataset.eventDate||''))
    .forEach(card=>listing.appendChild(card));
});

/* SITE-21: cabeçalho sem a sigla repetida junto ao símbolo. */
document.addEventListener('DOMContentLoaded',()=>{
  const headerName=document.querySelector('header.top .brand strong');
  if(headerName?.textContent.trim()==='ANAI')headerName.remove();
});
/* SITE-21: capas de cartaz nas Próximas iniciativas e na Agenda.
   Só carrega imagens existentes: não expõe links quebrados. */
document.addEventListener('DOMContentLoaded',()=>{
  const posters={
    'exposicao-gesto-move': ['assets/media2026/src_04.webp','Cartaz da exposição O Gesto que nos Move'],
    'mercadinho-santo-antonio': ['assets/media2026/src_08.webp','Cartaz do Mercadinho de Natal Solidário'],
    'convivio-natalicio-utl': ['assets/media2026/src_27.webp','Cartaz do Convívio Natalício da UTL'],
    'natal-ia': ['assets/media2026/src_26.webp','Cartaz do minicurso Natal com Inteligência Artificial'],
    'ceramica-natal': ['assets/media2026/2026-12-08_19_workshop_ceramica_natal.webp','Cartaz do workshop de Cerâmica de Natal'],
    'workshop-pintura-coimbrashopping': ['assets/media2026/src_29.webp','Cartaz da agenda natalícia ANAI'],
    'venda-natal-coimbrashopping': [null,null]
  };
  document.querySelectorAll('#proximos-eventos .event-card').forEach(card=>{
    if(card.querySelector('.event-poster-link'))return;
    const link=card.querySelector('a[href*="#"]');
    const id=link?.getAttribute('href')?.split('#')[1];
    if(!id||!posters[id]||!posters[id][0])return;
    const [src,alt]=posters[id];
    const probe=new Image();
    probe.onload=()=>{
      if(!card.isConnected)return;
      const a=document.createElement('a');
      a.className='event-poster-link';
      a.href=link.getAttribute('href');
      a.setAttribute('aria-label','Ver detalhes: '+alt);
      const img=document.createElement('img');
      img.className='event-poster';
      img.src=src;img.alt=alt;img.loading='lazy';
      a.append(img);card.prepend(a);
    };
    probe.src=src;
  });
  const agenda=document.getElementById('arquivo-eventos');
  // Os cartazes na Agenda são tratados pelo bloco SITE-20;
  // as capas acima estão reservadas à página inicial.
});

/* SITE-24: fotografias documentais e vídeo na secção Notícias. */
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.news-media[data-photo-if-available]').forEach(container=>{
    const url=container.dataset.photoIfAvailable;
    const im=new Image();
    im.onload=()=>{
      if(!container.isConnected)return;
      im.alt=container.dataset.photoAlt||'Fotografia da actividade';
      im.loading='lazy';
      container.append(im);
    };
    im.src=url;
  });
  // Prioridade ao MP4 de origem, quando for carregado. Caso contrário,
  // conserva-se o leitor incorporado e a hiperligação para o Facebook.
  const box=document.querySelector('#video-anai-caceres .video-embed');
  if(box){
    const src='assets/media2026/apresentacao_anai_caceres.mp4';
    fetch(src,{method:'HEAD'}).then(r=>{
      if(!r.ok||!box.isConnected)return;
      const video=document.createElement('video');
      video.controls=true;
      video.preload='metadata';
      video.playsInline=true;
      video.setAttribute('aria-label','Apresentação institucional da ANAI em castelhano');
      const source=document.createElement('source');source.src=src;source.type='video/mp4';
      video.appendChild(source);
      box.replaceChildren(video);
    }).catch(()=>{});
  }
});
