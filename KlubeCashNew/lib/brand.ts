// Logos do KlubeCash servidas pelo lado PHP (/assets/images). A versão no endereço fura o cache de navegador e CDN
// quando a imagem é trocada: mude LOGO_VERSAO sempre que substituir os arquivos.
const LOGO_VERSAO = '20261129';

export const LOGO_LARANJA = `/assets/images/logolaranja.png?v=${LOGO_VERSAO}`;
export const LOGO_BRANCO = `/assets/images/logobranco.png?v=${LOGO_VERSAO}`;
/** Proporção real dos arquivos (660 x 231). O CSS de cada tela define a largura e deixa a altura automática. */
export const LOGO_LARGURA = 660;
export const LOGO_ALTURA = 231;
