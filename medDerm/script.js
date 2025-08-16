
    // ------- Data (sample curated items) -------
    
    const DATA = [
      {
        id: 'cond-acne',
        type: 'condition',
        name: 'Acne Vulgaris',
        tags: ['acne', 'comedones', 'pimples', 'oily skin'],
        desc: 'A common inflammatory skin condition with comedones and papules. Best managed with gentle cleansing, non‑comedogenic moisturizers, and targeted actives.',
        usage: 'Start with once‑daily active; increase to twice daily as tolerated. Avoid over‑washing.',
        effects: 'Reduced new breakouts in 6–8 weeks, less inflammation, improvement in texture.',
        rx: false, supervise: false
      },
      {
        id: 'tretinoin',
        type: 'treatment',
        name: 'Tretinoin (Topical Retinoid)',
        tags: ['acne', 'anti‑aging', 'retinoid', 'hyperpigmentation'],
        desc: 'Vitamin A derivative that normalizes keratinization and boosts cell turnover. Gold‑standard for acne and photoaging.',
        usage: 'Pea‑sized amount at night on dry skin, 2–3x/week then build to nightly. Use moisturizer and daily SPF.',
        effects: 'Fewer comedones and inflammatory lesions over 8–12 weeks; gradual smoothing and brightening.',
        rx: true, supervise: true
      },
      {
        id: 'benzoyl',
        type: 'product',
        name: 'Benzoyl Peroxide 2.5–5% Cleanser',
        tags: ['acne', 'antibacterial', 'otc'],
        desc: 'OTC antibacterial that reduces C. acnes and helps prevent resistance when paired with retinoids.',
        usage: 'Lather gently, contact time 60–90 seconds, then rinse. 1–2x daily as tolerated.',
        effects: 'Less redness and fewer pustules within 2–4 weeks.',
        rx: false, supervise: false
      },
      {
        id: 'niacinamide',
        type: 'product',
        name: 'Niacinamide 4–10% Serum',
        tags: ['oil control', 'barrier', 'brightening', 'hyperpigmentation'],
        desc: 'Supports barrier function, balances sebum, and softens uneven tone. Pairs well with most routines.',
        usage: 'Apply after cleansing, before moisturizer, once or twice daily.',
        effects: 'More balanced oiliness, refined appearance of pores over 4–8 weeks.',
        rx: false, supervise: false
      },
      {
        id: 'azelaic',
        type: 'product',
        name: 'Azelaic Acid 10–15% Gel/Cream',
        tags: ['acne', 'rosacea', 'hyperpigmentation', 'melasma'],
        desc: 'Multifunctional dicarboxylic acid with anti‑inflammatory and tyrosinase‑inhibiting effects. Helpful for acne and post‑inflammatory marks.',
        usage: 'Use once daily, increase to twice daily if tolerated. Combine with SPF.',
        effects: 'Gentle brightening and reduced redness over 6–8 weeks.',
        rx: false, supervise: false
      },
      {
        id: 'hydroquinone',
        type: 'treatment',
        name: 'Hydroquinone 2–4%',
        tags: ['hyperpigmentation', 'melasma', 'skin whitening', 'brightening'],
        desc: 'Tyrosinase inhibitor used short‑term for hyperpigmentation. Requires careful cycles and medical guidance to minimize adverse effects.',
        usage: 'Apply thin layer to affected areas once nightly for up to 12 weeks, then off‑cycle. Always use high‑SPF sunscreen.',
        effects: 'Noticeable lightening of dark patches within 6–12 weeks when used correctly.',
        rx: true, supervise: true
      },
      {
        id: 'ceramide',
        type: 'product',
        name: 'Ceramide‑rich Moisturizer',
        tags: ['barrier repair', 'eczema', 'dryness', 'sensitivity'],
        desc: 'Replenishes lipids to support the skin barrier—key for eczema and retinoid routines.',
        usage: 'Use morning and night, and to buffer actives if irritation occurs.',
        effects: 'Less dryness and irritation within days; barrier resilience with continued use.',
        rx: false, supervise: false
      },
      {
        id: 'oat-cleanser',
        type: 'product',
        name: 'Oat Amino Acid Cleanser',
        tags: ['eczema', 'sensitive', 'fragrance‑free'],
        desc: 'Ultra‑gentle, sulfate‑free cleanser that preserves skin lipids. Ideal for sensitive and eczematous skin.',
        usage: 'Cleanse with lukewarm water once or twice daily. Avoid over‑cleansing.',
        effects: 'Immediate softness; reduced tightness over 1–2 weeks.',
        rx: false, supervise: false
      },
      {
        id: 'zinc',
        type: 'supplement',
        name: 'Zinc (e.g., Zinc Picolinate 15–30 mg)',
        tags: ['supplement', 'acne', 'immune'],
        desc: 'Supports immune function and may help reduce inflammatory acne in some individuals.',
        usage: 'Take with food to reduce nausea; avoid combining with high‑dose iron.',
        effects: 'Potential reduction in inflammatory lesions over 8–12 weeks.',
        rx: false, supervise: true
      },
      {
        id: 'omega3',
        type: 'supplement',
        name: 'Omega‑3 (EPA/DHA)',
        tags: ['supplement', 'inflammation', 'eczema'],
        desc: 'Anti‑inflammatory support that may complement eczema and acne care strategies.',
        usage: 'Follow label dosing; consult a clinician if on blood thinners.',
        effects: 'General improvement in skin comfort over several weeks.',
        rx: false, supervise: true
      },
      {
        id: 'eczema',
        type: 'condition',
        name: 'Atopic Dermatitis (Eczema)',
        tags: ['eczema', 'itch', 'barrier', 'dry patches'],
        desc: 'Chronic relapsing condition characterized by dry, itchy patches and barrier dysfunction.',
        usage: 'Daily emollients, fragrance‑light care, short lukewarm showers; consider prescription anti‑inflammatories during flares.',
        effects: 'Improved comfort and fewer flares with consistent barrier care.',
        rx: false, supervise: true
      },
      {
        id: 'spf',
        type: 'product',
        name: 'Broad‑Spectrum Sunscreen SPF 50+',
        tags: ['uv', 'hyperpigmentation', 'melasma', 'photoaging'],
        desc: 'Daily photoprotection prevents darkening of spots and reduces photoaging risk.',
        usage: '2‑finger rule for face/neck; reapply every 2–3 hours outdoors.',
        effects: 'Helps maintain brightening results and prevents worsening of melasma.',
        rx: false, supervise: false
      }
    ];

    // ------- Helpers -------
    const $ = (sel, el=document) => el.querySelector(sel);
    const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));

    function normalize(s){ return (s||'').toLowerCase(); }

    function searchData(query, typeFilter='all'){
      const q = normalize(query);
      const words = q.split(/\s*\|\s*|\s+/).filter(Boolean);
      return DATA.filter(item => {
        if(typeFilter !== 'all' && item.type !== typeFilter) return false;
        if(words.length === 0) return true; // no query, show all in filter
        const hay = normalize([item.name, item.desc, item.tags?.join(' ')].join(' '));
        return words.every(w => hay.includes(w));
      });
    }

    function badgeFor(item){
      const badges = [];
      if(item.rx) badges.push(["Prescription", "rx"]);
      badges.push([ item.rx ? "Doctor oversight" : item.supervise ? "Recommend supervision" : "OTC / Self‑care", item.rx ? "supervise" : (item.supervise ? "supervise" : "otc") ]);
      badges.push([ item.type.charAt(0).toUpperCase()+item.type.slice(1), ""]);
      return badges;
    }

    function renderResults(list){
      const grid = $('#resultsGrid');
      grid.innerHTML = '';
      const tpl = $('#resultCardTpl');
      if(list.length === 0){
        grid.innerHTML = '<p style="grid-column:1/-1; color:var(--muted)">No results yet. Try a broader term or a different category.</p>';
        return;
      }
      list.forEach(item => {
        const node = tpl.content.cloneNode(true);
        node.querySelector('.js-eyebrow').textContent = item.type.toUpperCase();
        node.querySelector('.js-title').textContent = item.name;
        const badgesEl = node.querySelector('.js-badges');
        badgeFor(item).forEach(([label, cls]) => {
          const b = document.createElement('span');
          b.className = 'badge ' + (cls||'');
          b.textContent = label;
          badgesEl.appendChild(b);
        });
        node.querySelector('.js-desc').innerHTML = `<p>${item.desc}</p><p><em>${item.usage}</em></p>`;
        node.querySelector('.js-effects').textContent = item.effects;
        const tags = node.querySelector('.js-tags');
        (item.tags||[]).forEach(t => {
          const tag = document.createElement('span');
          tag.className = 'tag'; tag.textContent = `#${t}`; tags.appendChild(tag);
        });
        node.querySelector('.js-cta').addEventListener('click', () => {
          alert(`${item.name}\n\n${item.desc}\n\nUsage: ${item.usage}\n\nEffects: ${item.effects}`);
        });
        node.querySelector('.js-save').addEventListener('click', (e) => {
          e.currentTarget.textContent = 'Saved';
        });
        grid.appendChild(node);
      });
    }

    // ------- UI wiring -------
    const searchForm = $('#searchForm');
    const searchInput = $('#searchInput');
    const resultsNote = $('#resultsNote');
    const typeFilters = $('#typeFilters');

    function doSearch(pushHash=true){
      const q = searchInput.value.trim();
      const activeType = $('.chip.active[data-type]')?.dataset.type || 'all';
      const list = searchData(q, activeType);
      renderResults(list);
      resultsNote.textContent = `${list.length} result${list.length!==1?'s':''} for “${q||'all'}” in ${activeType}`;
      if(pushHash) location.hash = `results?q=${encodeURIComponent(q)}&type=${activeType}`;
    }

    searchForm.addEventListener('submit', (e) => { e.preventDefault(); doSearch(); });

    $('#quickChips').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip'); if(!chip) return;
      const val = chip.dataset.q; searchInput.value = val; doSearch();
      $$('#quickChips .chip').forEach(c => c.classList.remove('active')); chip.classList.add('active');
      window.scrollTo({ top: document.querySelector('#results').offsetTop - 70, behavior:'smooth' });
    });

    typeFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip'); if(!chip) return;
      $$('#typeFilters .chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      doSearch();
    });

    // Highlight active nav link by hash
    function highlightNav(){
      const h = location.hash.split('?')[0] || '#home';
      $$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href')===h));
    }
    window.addEventListener('hashchange', () => { applyHash(); highlightNav(); });

    function applyHash(){
      const hash = location.hash || '#home';
      if(hash.startsWith('#results')){
        const q = new URLSearchParams(hash.split('?')[1]||'');
        const query = q.get('q') || '';
        const type = q.get('type') || 'all';
        searchInput.value = query;
        $$('#typeFilters .chip').forEach(c => c.classList.toggle('active', c.dataset.type===type));
        renderResults(searchData(query, type));
        resultsNote.textContent = `Results for “${query||'all'}” in ${type}`;
      }
    }

    // Init
    document.addEventListener('DOMContentLoaded', () => {
      $('#year').textContent = new Date().getFullYear();
      highlightNav();
      applyHash();
      // Initial showcase results
      if(!location.hash){
        searchInput.value = 'acne';
        doSearch(false);
      }
    });
