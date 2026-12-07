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
  "index.html": {
    "hero": "assets/paineis/home_hero.webp",
    "cards": [
      "assets/paineis/home_servicos.webp",
      "assets/paineis/home_utl.webp",
      "assets/paineis/home_associacao.webp",
      "assets/paineis/home_contactos.webp"
    ]
  },
  "a-anai.html": {
    "hero": "assets/paineis/anai_hero.webp",
    "cards": [
      "assets/paineis/anai_historia.webp",
      "assets/oficina_ia.jpg",
      "assets/paineis/anai_recursos_humanos.webp",
      "assets/paineis/anai_orgaos_sociais.webp",
      "assets/paineis/anai_documentos.webp",
      "assets/paineis/anai_sustentabilidade.webp"
    ]
  },
  "servicos-e-valencias.html": {
    "hero": "assets/atividade_oficina_gerada_ia.webp",
    "cards": [
      "assets/paineis/servicos_oficina.webp",
      "assets/apoio_ia.jpg",
      "assets/paineis/servicos_apoio.webp",
      "assets/paineis/servicos_alargado.webp",
      "assets/paineis/servicos_banco.webp",
      "assets/paineis/servicos_observatorio.webp"
    ]
  },
  "centro-de-dia.html": {
    "hero": "assets/acolhimento_ia.jpg",
    "cards": [
      false,
      false,
      false,
      false,
      false,
      false
    ]
  },
  "utl.html": {
    "hero": "assets/media2026/src_01.webp",
    "cards": [
      "assets/aprendizagem_ia.jpg",
      "assets/paineis/utl_horarios.webp",
      "assets/paineis/utl_minicursos.webp",
      "assets/paineis/utl_como_frequentar.webp",
      "assets/paineis/utl_actividades.webp",
      "assets/paineis/utl_actualidade.webp"
    ]
  },
  "contactos.html": {
    "hero": "assets/paineis/contactos_hero.webp",
    "cards": []
  },
  "noticias-e-agenda.html": {
    "hero": "assets/participacao_gerada_ia.webp",
    "cards": [
      false,
      false,
      false
    ]
  },
  "participar.html": {
    "hero": "assets/participar/participar_banner.webp",
    "cards": [
      "assets/participar/participar_associados.webp",
      "assets/participar/participar_voluntariado.webp",
      "assets/participar/participar_donativos.webp",
      "assets/participar/participar_parcerias.webp",
      "assets/participar/participar_recrutamento.webp"
    ]
  }
};
  const site35Alt={
  "home_hero.webp": "Grupo sénior conversa sobre iniciativas comunitárias, imagem ilustrativa gerada por IA",
  "home_servicos.webp": "Colaboradora presta informações a uma pessoa sénior, imagem ilustrativa gerada por IA",
  "home_utl.webp": "Docente apresenta uma aula a alunos seniores, imagem ilustrativa gerada por IA",
  "home_associacao.webp": "Participantes observam fotografias de memória histórica, imagem ilustrativa gerada por IA",
  "home_contactos.webp": "Utentes consultam um placard de informações e contactos, imagem ilustrativa gerada por IA",
  "anai_hero.webp": "Reunião de pessoas de diferentes gerações numa associação, imagem ilustrativa gerada por IA",
  "servicos_oficina.webp": "Pessoas seniores participam numa oficina de aguarela, imagem ilustrativa gerada por IA",
  "servicos_apoio.webp": "Colaboradora apoia uma pessoa idosa no atendimento individual, imagem ilustrativa gerada por IA",
  "servicos_alargado.webp": "Pessoa idosa consulta informação com acompanhante, imagem ilustrativa gerada por IA",
  "servicos_banco.webp": "Pessoa sénior experimenta um andarilho com orientação, imagem ilustrativa gerada por IA",
  "servicos_observatorio.webp": "Participantes analisam dados e gráficos sobre envelhecimento, imagem ilustrativa gerada por IA",
  "utl_minicursos.webp": "Formandos seniores participam numa oficina de pintura, imagem ilustrativa gerada por IA",
  "contactos_hero.webp": "Pessoas seniores consultam informações e horários num placard, imagem ilustrativa gerada por IA"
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
    // SITE-32: conservar a imagem anterior até as novas fotografias IA
    // terem sido carregadas no GitHub; nunca substituir por um painel vazio.
    if(target.startsWith('assets/paineis/')){
      const preload=new Image();
      preload.onload=()=>{
        if(!img.isConnected)return;
        img.setAttribute('src',target);
        img.alt=site35Alt[target.split('/').pop()]||img.dataset.aiAlt||img.alt;
        img.closest('.card, .feature')?.classList.remove('photo-text-only');
      };
      preload.onerror=()=>{/* manter a imagem anterior até existir o novo ficheiro */};
      preload.src=target;
      return;
    }
    // Não mostrar uma fotografia errada ou repetida durante o carregamento.
    img.removeAttribute('src');
    const card=img.closest('.card, .feature');
    card?.classList.add('photo-text-only');
    const check=new Image();
    check.onload=()=>{
      if(!img.isConnected)return;
      img.setAttribute('src',target);
      img.alt=site35Alt[target.split('/').pop()]||img.alt;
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

/* SITE-31 — Biografias em janelas nativas e planos pedagógicos oficiais (2026/2027). */
document.addEventListener('DOMContentLoaded',()=>{
 const grid=document.querySelector('.utl-course-grid');if(!grid)return;
 const source="https://www.anai.pt/_files/ugd/98af01_";
 const bios={"Nuno Pereira":{"file":"6dfcea73cc8d42859db70b50c8076d36","paragraphs":["Licenciado em Geografia pela Faculdade de Letras da Universidade de Coimbra, na variante de Estudos Ambientais, e pós-graduado em Património, Ambiente e Turismo Cultural. Formador certificado desde 2006.","Desenvolveu trabalhos de consultoria e investigação em Geografia da Saúde para a Direção-Geral da Saúde e foi investigador do NICIF da Universidade de Coimbra. Prestou serviços técnicos à Fundação Inês de Castro, no Mosteiro de Santa Clara-a-Velha, e trabalhou na gestão de projectos de revitalização patrimonial na SPIRA.","Tem actividade formativa nas áreas do ambiente, património e gestão turística. Integra a UTL/ANAI desde setembro de 2024, com docência em Património Cultural, Dinâmica da Terra, Inteligência Artificial e Informática."]},"Dora Almeida":{"file":"45c3413f578c40b098bbf673568c97fb","paragraphs":["Licenciada em Línguas e Literaturas Modernas, variante de Estudos Franceses e Ingleses, pela Faculdade de Letras da Universidade de Coimbra, e pós-graduada em Gestão e Administração Escolar pela Universidade Internacional da Figueira da Foz.","Possui habilitação profissional para a docência nos ensinos básico e secundário. Frequentou diversas acções de formação sobre o ensino de Inglês, incluindo iniciativas da Universidade de Coimbra e do British Council.","Leciona Inglês no 1.º Ciclo do Ensino Básico desde 2005, no âmbito das Actividades de Enriquecimento Curricular. Iniciou a docência na Universidade do Tempo Livre em 2009."]},"Gaia Bertoneri":{"file":"e7f698749f314176ae2ca3cd619ce726","paragraphs":["Natural de Pietrasanta, na Toscana, é docente de Língua Italiana na ANAI desde 2023 e na Universidade do Minho.","É doutorada em Literatura Portuguesa contemporânea e mestre em Tradução Literária. Dedica-se à tradução de literatura do português para italiano, incluindo obras de Maria Teresa Horta, Herberto Helder, José Eduardo Agualusa e outros autores."]},"Cármen Mendes":{"file":"e8bb9467b7e849fea74c5580c0853587","paragraphs":["Escritora, mentora de escrita criativa no género Conto, com trabalho na edição, revisão e coordenação de actividades de escrita.","Tem formação avançada em escrita de ficção, frequentou cursos na área e publicou contos em duas antologias resultantes de concursos literários. Acompanha escritores iniciantes, em desenvolvimento e com projectos em curso no género Conto."]},"Pedro Ferrão":{"file":null,"word":"360ec47edb2949639b13b73da997b736.doc?dn=Curriculum%20abreviado%202026%20(1).doc","local":"biografias/Bio_Pedro_Ferrao_2026_CONVERTIDO_WORD.pdf","paragraphs":["Pedro Miguel Ferrão nasceu em Coimbra em 1965. Licenciou-se em História, variante de História da Arte, na Faculdade de Letras da Universidade de Coimbra, em 1990.","Colaborou no Secretariado do Núcleo Português da exposição Feitorias – Arte Portuguesa na Época dos Descobrimentos (Europália/91) e integrou a Equipa Nacional do Inventário do Património Cultural Móvel entre 1991 e 1999.","Desde 1999 exerce funções de Técnico Superior de Museologia no Museu Nacional de Machado de Castro, colaborando no estudo, inventário e concepção de exposições. É professor convidado de História da Arte na UTL/ANAI desde 2002; foi também convidado para leccionar na Escola de Hotelaria e Turismo de Coimbra."]},"João Gouveia Monteiro":{"file":"9fc335e872fe47de86996c318e055676","paragraphs":["Professor Catedrático da Faculdade de Letras da Universidade de Coimbra, aposentado em abril de 2025. Licenciou-se em História em 1981 e leccionou, desde 1982, disciplinas de história medieval, cultura medieval, história antiga, história militar e história das religiões.","Autor de mais de 160 trabalhos científicos, incluindo 30 livros, dedica-se especialmente à história medieval e das tradições religiosas mundiais. Entre os seus trabalhos encontram-se História Concisa das Grandes Religiões (2021) e História das Religiões. Da origem dos deuses às religiões do futuro (2023).","Foi Pró-Reitor para a Cultura, Director da Imprensa e Director da Biblioteca Geral da Universidade de Coimbra. É fundador e director da Academia para o Encontro de Culturas e de Religiões da Universidade de Coimbra (APECER-UC). Participou em numerosos projectos, conferências, actividades editoriais e iniciativas de diálogo intercultural."]},"José Ribeiro Ferreira":{"file":"c5a12ca86212482a9aeb1526a9898c86","paragraphs":["Professor Catedrático Jubilado da Universidade de Coimbra, desenvolveu investigação e publicou trabalhos em cultura clássica, história antiga, arte grega e recepção da cultura greco-romana.","Leccionou disciplinas de cultura, história, literatura, mitologia e arte greco-romana e exerceu diversos cargos académicos na Faculdade de Letras.","Foi Presidente da Direcção da ANAI e, segundo a nota biográfica disponibilizada pela instituição, preside à Assembleia Geral. É autor de mais de duas centenas e meia de trabalhos científicos e de vários títulos de poesia; foi também presidente do Rotary Club de Coimbra."]},"José Castela":{"file":"0a969a22b7e64cb79ace7098fe7714a4","paragraphs":["Professor aposentado, licenciado em Filosofia. Ligado ao teatro desde os nove anos de idade, é actor da Cooperativa de Teatro Bonifrates e integra a sua equipa directiva."]},"Samuel Perdigão Simões":{"file":"67a9a84f49ff47fdb8ceb6d844f08d4f","paragraphs":["Artista plástico e formador, nascido em Coimbra em 1975. Licenciou-se em Artes Plásticas, na vertente de Pintura, pela A.R.C.A. – Escola Universitária das Artes de Coimbra, em 2000.","Desde 1998 orienta aulas e workshops de desenho, pintura e outras técnicas artísticas em ateliers e universidades seniores.","Desenvolveu projectos de ecocenografia para bailados no Teatro Académico de Gil Vicente e explora diversas linguagens artísticas, incluindo ecodesign, fotografia, arte do vidro, mosaico e pintura expressionista."]}};
 const plans={"dinamica":["f5458770a093441aabd8ed871ea05a8f","Plano_Dinamica_da_Terra_2026-27.pdf"],"escrita":["934efd5e00e64d2eb24f09902d7d45bc","Plano_Escrita_de_Ficcao.pdf"],"historia-arte":["2579e81741de46168c423ed4b2d4a112","Plano_Historia_da_Arte_2021-22_ARQUIVO.pdf","Programa arquivado de 2021/22 (ano diferente de 2026/27)"],"religioes":["d1c16a8c285345e48a9389dc79d10f06","Plano_Historia_das_Religioes_2026-27.pdf"],"informatica":["79af2db9491c46b68d03eb25d8454136","Plano_Informatica_2026-27.pdf"],"ingles-iniciacao":["e6140a5aca8443978c407ea39f8d5fd1","Plano_Ingles_Iniciacao_2026-27.pdf"],"ingles-pos":["4050c28a110541eaaa25349e3c3cfbd0","Plano_Ingles_III_Pos_Intermedio_2026-27.pdf"],"ingles-elementar":["d240684e3fa94810abe5eb9504be8b1a","Plano_Ingles_I_Elementar_2026-27.pdf"],"ingles-intermedio":["5ffe090ad8b6417d9a041eb1ed41f1f7","Plano_Ingles_II_Intermedio_2026-27.pdf"],"ia":["e6dd4e92797341a79665fe50751f2ce1","Plano_Inteligencia_Artificial_2026-27.pdf"],"italiano-inicial":["e17dd5188e9e4da5b88c246242c192a3","Plano_Italiano_A1_Inicial_2026-27.pdf"],"italiano-intermedio":[null,"Plano_Italiano_B2_Intermedio_2026-27_CONVERTIDO_WORD.pdf"],"mitologia":["6882df6ede4a41b98aff07d05ed6781b","Plano_Mitologia_Greco_Romana_2026-27.pdf"],"teatro":["89daa2847a2445d4ad62ead93f25f250","Plano_Oficina_de_Teatro.pdf"],"patrimonio":["54aad8485d26442e92d07985bda93605","Plano_Patrimonio_Cultural_III_2026-27.pdf"],"pintura1":["82e50df005394737a94c3da0f6126338","Plano_Pintura_I_e_II_Atelier_Livre.pdf"],"pintura2":["82e50df005394737a94c3da0f6126338","Plano_Pintura_I_e_II_Atelier_Livre.pdf"]};
 const teachers={"dinamica":"Nuno Pereira","escrita":"Cármen Mendes","historia-arte":"Pedro Ferrão","religioes":"João Gouveia Monteiro","informatica":"Nuno Pereira","ingles-iniciacao":"Dora Almeida","ingles-pos":"Dora Almeida","ingles-elementar":"Dora Almeida","ingles-intermedio":"Dora Almeida","ia":"Nuno Pereira","italiano-inicial":"Gaia Bertoneri","italiano-intermedio":"Gaia Bertoneri","mitologia":"José Ribeiro Ferreira","teatro":"José Castela","patrimonio":"Nuno Pereira","pintura1":"Samuel Perdigão Simões","pintura2":"Samuel Perdigão Simões"};
 const ids=new Map(Object.keys(bios).map((name,i)=>[name,'utl-bio-'+(i+1)]));
 const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
 const availablePdf=(path,a)=>{
  const local='downloads/utl/'+path;
  fetch(local,{method:'HEAD'}).then(r=>{if(r.ok&&a.isConnected){a.href=local;a.classList.remove('pending-pdf');a.removeAttribute('title');}}).catch(()=>{});
 };
 Object.entries(bios).forEach(([name,data])=>{
   const modal=make('dialog','utl-bio-dialog');modal.id=ids.get(name);modal.setAttribute('aria-label','Biografia de '+name);
   const wrap=make('div','utl-bio-dialog-content');
   const top=make('div','utl-bio-dialog-header');top.append(make('h2','',name));
   const close=make('button','utl-bio-close','Fechar ×');close.type='button';close.setAttribute('aria-label','Fechar biografia de '+name);close.addEventListener('click',()=>modal.close());top.append(close);wrap.append(top);
   data.paragraphs.forEach(t=>wrap.append(make('p','',t)));
   const foot=make('p','utl-bio-source');const a=make('a','',data.local?'Consultar currículo (PDF) ↗':'Consultar biografia original (PDF) ↗');a.target='_blank';a.rel='noopener noreferrer';
   a.href=data.file?source+data.file+'.pdf':source+data.word;
   if(data.local){a.textContent='Consultar currículo original (Word) ↗';availablePdf(data.local,a);
      const clone=make('a','utl-bio-converted','Currículo convertido em PDF ↓');clone.href='downloads/utl/'+data.local;clone.hidden=true;
      fetch(clone.href,{method:'HEAD'}).then(r=>{if(r.ok){clone.hidden=false;a.textContent='Consultar currículo original (Word) ↗';}}).catch(()=>{});
      foot.append(clone);
   }
   foot.prepend(a);wrap.append(foot);modal.append(wrap);document.body.append(modal);
   modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
 });
 grid.querySelectorAll('article.utl-course').forEach(card=>{
  const name=teachers[card.id],cfg=plans[card.id];if(!name||!cfg)return;
  let teacherLine=card.querySelector('.utl-course-teacher');
  if(!teacherLine){teacherLine=make('p','utl-course-teacher');const after=card.querySelector('h3');after?.insertAdjacentElement('afterend',teacherLine);}
  teacherLine.replaceChildren(make('strong','', 'Docente: '));
  const button=make('button','utl-teacher-button',name);button.type='button';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-label','Consultar biografia de '+name);
  button.addEventListener('click',()=>document.getElementById(ids.get(name))?.showModal());teacherLine.append(button);
  const path='planos/'+cfg[1];const p=make('p','utl-course-plan');const link=make('a','utl-plan-link',cfg[0]?'Plano pedagógico (PDF) ↓':'Plano pedagógico (PDF convertido) ↓');
  link.href=cfg[0]?source+cfg[0]+'.pdf':'downloads/utl/'+path;
  link.target='_blank';link.rel='noopener noreferrer';
  if(cfg[0])availablePdf(path,link);else{
    const word='https://www.anai.pt/_files/ugd/98af01_dd4fa60a816d499caf83406c6257406e.docx';
    link.href=word;link.textContent='Plano original (Word) ↓';
    fetch('downloads/utl/'+path,{method:'HEAD'}).then(r=>{if(r.ok&&link.isConnected){link.href='downloads/utl/'+path;link.textContent='Plano pedagógico (PDF convertido) ↓';}}).catch(()=>{});
  }
  p.append(link);card.append(p);
  if(cfg[2])card.append(make('p','utl-plan-warning',cfg[2]));
 });
});

/* SITE-34: cartões de respostas sociais. As imagens locais carregam primeiro;
   imagens institucionais externas substituem-nas apenas se carregarem. */
document.addEventListener('DOMContentLoaded',()=>{
  if(!location.pathname.endsWith('/servicos-e-valencias.html'))return;
  document.querySelectorAll('.card .card-img[data-photo-priority]').forEach(img=>{
    const url=img.dataset.photoPriority;
    if(!url)return;
    const preferred=new Image();
    preferred.onload=()=>{
      if(!img.isConnected||!preferred.naturalWidth)return;
      img.src=url;
      img.alt=img.dataset.priorityAlt||img.alt;
    };
    preferred.onerror=()=>{};
    preferred.src=url;
  });
});
