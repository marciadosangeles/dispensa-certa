/*
 * Dispensa Certa — preferências de acessibilidade.
 * Tamanho do texto, alto contraste, espaçamento e animações.
 * Salvas só no aparelho (localStorage "dc-acess") e aplicadas como data-* no <html>.
 */
(function () {
  var raiz = document.documentElement, dlg = document.getElementById("dlg-acess");
  function ler() { try { return JSON.parse(localStorage.getItem("dc-acess") || "{}"); } catch (e) { return {}; } }
  function gravar(a) { try { localStorage.setItem("dc-acess", JSON.stringify(a)); } catch (e) {} }
  var a = ler();

  function aplicar() {
    if (a.texto) raiz.dataset.texto = a.texto; else delete raiz.dataset.texto;
    if (a.contraste) raiz.dataset.contraste = "alto"; else delete raiz.dataset.contraste;
    if (a.movimento) raiz.dataset.movimento = "reduzido"; else delete raiz.dataset.movimento;
    if (a.espaco) raiz.dataset.espaco = "amplo"; else delete raiz.dataset.espaco;
  }
  function marcar() {
    var r = document.querySelector('input[name=texto][value="' + (a.texto || "") + '"]');
    if (r) r.checked = true;
    document.getElementById("ac-contraste").checked = !!a.contraste;
    document.getElementById("ac-movimento").checked = !!a.movimento;
    document.getElementById("ac-espaco").checked = !!a.espaco;
  }
  function anunciar(t) { if (window.DCAnunciar) window.DCAnunciar(t); }

  dlg.addEventListener("change", function (e) {
    var el = e.target;
    if (el.name === "texto") { a.texto = el.value; anunciar("Tamanho do texto: " + el.nextElementSibling.textContent); }
    else if (el.id === "ac-contraste") { a.contraste = el.checked; anunciar(el.checked ? "Alto contraste ativado" : "Alto contraste desativado"); }
    else if (el.id === "ac-movimento") { a.movimento = el.checked; anunciar(el.checked ? "Animações desativadas" : "Animações ativadas"); }
    else if (el.id === "ac-espaco") { a.espaco = el.checked; anunciar(el.checked ? "Espaçamento ampliado" : "Espaçamento normal"); }
    else return;
    gravar(a); aplicar();
  });
  document.getElementById("botao-acess").addEventListener("click", function () {
    marcar();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  /* O rodapé abre o mesmo diálogo pelo atributo data-abre; marca as opções antes. */
  document.querySelectorAll('[data-abre="acess"]').forEach(function (b) { b.addEventListener("click", marcar, true); });
  marcar(); aplicar();
})();
