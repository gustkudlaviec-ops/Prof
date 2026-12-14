/* Continum — animação de abertura de livro.
 * O livro sai do lugar (estante 2D, estante 3D, lista, qualquer aba), vai para o
 * centro da tela em 1 segundo, o fundo escurece e a capa se abre devagar.
 * Depois a animação termina e o painel do livro aparece.
 *
 * Para ajustar a velocidade, mude as constantes abaixo (em milissegundos). */
(() => {
  'use strict';

  const FLY_MS = 1000;        // tempo do livro saindo do lugar e indo para a frente
  const OPEN_DELAY_MS = 550;  // quando a capa começa a abrir (durante o voo)
  const OPEN_MS = 950;        // duração da abertura lenta da capa
  const FADE_OUT_MS = 280;    // desaparecimento do palco ao mostrar o painel
  const EASE = 'cubic-bezier(.22,.7,.18,1)';
  const EASE_OPEN = 'cubic-bezier(.45,.05,.25,1)';

  let busy = false;
  let lastClick = { el: null, time: 0 };

  // Guarda o último livro 2D clicado, para saber de onde a animação deve sair
  // mesmo quando o clique chega por qualquer aba ou lista do site.
  document.addEventListener('click', e => {
    const el = e.target && e.target.closest ? e.target.closest('[data-book]') : null;
    lastClick = { el, time: performance.now() };
  }, true);

  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function targetRect() {
    const vw = window.innerWidth, vh = window.innerHeight;
    let h = Math.min(vh * 0.72, 480);
    let w = h * 0.7;
    if (w > vw * 0.78) { w = vw * 0.78; h = w / 0.7; }
    return { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };
  }

  /**
   * opts: { title, author, symbol, color, color2, rect, hide(), show(), onOpen() }
   * rect = posição inicial do livro na tela (getBoundingClientRect). Sem rect,
   * o livro nasce do centro.
   */
  function play(opts) {
    const done = () => { try { opts.onOpen && opts.onOpen(); } catch (err) { console.error(err); } };
    if (busy) return;
    if (reduced()) { done(); return; }
    busy = true;

    // Origem: rect informado, senão o último livro 2D clicado há pouco.
    let rect = opts.rect;
    let hide = opts.hide, show = opts.show;
    if (!rect && lastClick.el && performance.now() - lastClick.time < 600 && document.body.contains(lastClick.el)) {
      const el = lastClick.el;
      rect = el.getBoundingClientRect();
      const prev = el.style.visibility;
      hide = () => { el.style.visibility = 'hidden'; };
      show = () => { el.style.visibility = prev; };
    }
    const t = targetRect();
    if (!rect || rect.width < 2 || rect.height < 2) {
      rect = { left: t.left + t.width * 0.4, top: t.top + t.height * 0.4, width: t.width * 0.2, height: t.height * 0.2 };
    }

    const c1 = opts.color || '#6f463b', c2 = opts.color2 || '#4a2c24';

    const stage = document.createElement('div');
    stage.className = 'bk-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `
      <div class="bk-dim"></div>
      <div class="bk-fly">
        <div class="bk-scene">
          <div class="bk-book">
            <div class="bk-pages"><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div class="bk-page-right"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
            <div class="bk-cover">
              <div class="bk-face bk-front" style="background:linear-gradient(145deg,${c1},${c2})">
                <span class="bk-sym">${esc(opts.symbol || '✦')}</span>
                <b>${esc(opts.title)}</b>
                <small>${esc(opts.author)}</small>
              </div>
              <div class="bk-face bk-inside"></div>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(stage);

    const dim = stage.querySelector('.bk-dim');
    const fly = stage.querySelector('.bk-fly');
    const book = stage.querySelector('.bk-book');
    const cover = stage.querySelector('.bk-cover');
    const front = stage.querySelector('.bk-front');
    const pages = stage.querySelector('.bk-pages');
    const pageRight = stage.querySelector('.bk-page-right');
    pages.style.opacity = pageRight.style.opacity = '0';

    // Posição inicial = onde o livro estava; o original some para parecer que ele saiu dali.
    const px = v => v + 'px';
    Object.assign(fly.style, { left: px(rect.left), top: px(rect.top), width: px(rect.width), height: px(rect.height) });
    if (hide) { try { hide(); } catch (e) { /* ignore */ } }

    const fill = { fill: 'forwards' };
    const anims = [];
    const A = (el, kf, o) => { const a = el.animate(kf, { ...fill, ...o }); anims.push(a); return a; };

    // Fundo escurece e dá foco só no livro.
    A(dim, [{ opacity: 0 }, { opacity: 1 }], { duration: FLY_MS, easing: 'ease-out' });

    // O livro sai do lugar e vai para a frente (centro da tela) em 1 segundo.
    A(fly, [
      { left: px(rect.left), top: px(rect.top), width: px(rect.width), height: px(rect.height) },
      { left: px(t.left), top: px(t.top), width: px(t.width), height: px(t.height) }
    ], { duration: FLY_MS, easing: EASE });

    // Leve giro 3D durante o voo, e o livro "pousa" de frente.
    A(book, [
      { transform: 'rotateY(-32deg) rotateX(10deg) scale(1)' },
      { transform: 'rotateY(-14deg) rotateX(4deg) scale(1)', offset: .7 },
      { transform: 'rotateY(-12deg) rotateX(3deg) scale(1.0)' }
    ], { duration: FLY_MS + OPEN_MS * 0.6, easing: EASE });

    // O texto da capa aparece enquanto o livro cresce (se começa de lombada fina não deforma).
    A(front.children[0], [{ opacity: 0 }, { opacity: 1 }], { duration: FLY_MS * .6, delay: FLY_MS * .25 });
    A(front.children[1], [{ opacity: 0 }, { opacity: 1 }], { duration: FLY_MS * .6, delay: FLY_MS * .25 });
    A(front.children[2], [{ opacity: 0 }, { opacity: 1 }], { duration: FLY_MS * .6, delay: FLY_MS * .25 });

    // Páginas surgem e a capa abre devagar.
    A(pages, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: OPEN_DELAY_MS });
    A(pageRight, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: OPEN_DELAY_MS });
    const openAnim = A(cover, [
      { transform: 'rotateY(0deg)' },
      { transform: 'rotateY(-168deg)' }
    ], { duration: OPEN_MS, delay: OPEN_DELAY_MS, easing: EASE_OPEN });
    // Ao abrir, o livro desliza um pouco para a direita para centralizar as páginas abertas.
    A(fly, [{ transform: 'translateX(0)' }, { transform: `translateX(${t.width * 0.5}px)` }], { duration: OPEN_MS, delay: OPEN_DELAY_MS, easing: EASE_OPEN });

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.removeEventListener('keydown', onKey, true);
      // Abre o painel por baixo, depois dissolve o palco.
      done();
      if (show) { try { show(); } catch (e) { /* ignore */ } }
      const out = stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_OUT_MS, fill: 'forwards' });
      out.onfinish = () => { stage.remove(); busy = false; };
      setTimeout(() => { if (stage.isConnected) { stage.remove(); busy = false; } }, FADE_OUT_MS + 400);
    };
    const onKey = e => {
      if (e.key === 'Escape' || e.key === 'Enter') { e.stopPropagation(); finish(); }
    };
    window.addEventListener('keydown', onKey, true);
    stage.addEventListener('click', finish);
    openAnim.onfinish = () => setTimeout(finish, 120);
  }

  window.ContinumBookAnim = { play, FLY_MS, OPEN_MS };
})();
