// ============================================================
//  TechCore — script.js
//  Regras: early return, sem else, funções declarativas
// ============================================================

'use strict';

// ── CONFIGURAÇÃO ─────────────────────────────────────────────
const WHATSAPP_NUMBER = '5531987654321'; // Substitua pelo número real
const WHATSAPP_MSG    = 'Olá! Gostaria de solicitar um orçamento.';

// ── DADOS: PRODUTOS ──────────────────────────────────────────
const produtos = [
  {
    id: 1,
    nome: 'Notebook Gamer RTX 4060',
    desc: 'Intel i7 13ª gen, 16GB RAM DDR5, SSD 512GB NVMe',
    preco: 5899,
    category: 'notebooks',
    destaque: 'Mais Vendido',
    imagem: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    nome: 'Notebook Ultrabook Pro 14"',
    desc: 'AMD Ryzen 7 7730U, 16GB RAM, SSD 512GB, bateria 12h',
    preco: 3499,
    category: 'notebooks',
    destaque: null,
    imagem: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    nome: 'Notebook Workstation 15"',
    desc: 'Intel Core i9, 32GB RAM, SSD 1TB, tela 4K OLED',
    preco: 9299,
    category: 'notebooks',
    destaque: 'Premium',
    imagem: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    nome: 'Placa de Vídeo RTX 4070',
    desc: 'NVIDIA GeForce, 12GB GDDR6X, Ray Tracing, DLSS 3',
    preco: 3299,
    category: 'hardware',
    destaque: 'Novo',
    imagem: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    nome: 'Processador Ryzen 9 7900X',
    desc: '12 núcleos / 24 threads, 4.7GHz boost, Socket AM5',
    preco: 2199,
    category: 'hardware',
    destaque: null,
    imagem: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 6,
    nome: 'SSD NVMe 1TB Gen4',
    desc: 'Leitura 7.000MB/s, Gravação 6.500MB/s, M.2 PCIe 4.0',
    preco: 489,
    category: 'hardware',
    destaque: null,
    imagem: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 7,
    nome: 'Memória RAM DDR5 32GB',
    desc: 'Kit 2x16GB, 6000MHz, CL36, RGB sincronizável',
    preco: 699,
    category: 'hardware',
    destaque: 'Novo',
    imagem: 'https://images.unsplash.com/photo-1562976540-1502c2145851?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 8,
    nome: 'Teclado Gamer Mecânico TKL',
    desc: 'Switch Red, retroiluminação RGB por tecla, anti-ghosting',
    preco: 349,
    category: 'perifericos',
    destaque: null,
    imagem: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 9,
    nome: 'Mouse Gamer 25600 DPI',
    desc: 'Sensor óptico 25K DPI, 7 botões prog., bateria 80h',
    preco: 229,
    category: 'perifericos',
    destaque: 'Oferta',
    imagem: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 10,
    nome: 'Headset Gamer 7.1 Surround',
    desc: 'Drivers 50mm, microfone removível com cancelamento',
    preco: 299,
    category: 'perifericos',
    destaque: null,
    imagem: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 11,
    nome: 'Monitor Curvo 34" UWQHD',
    desc: '165Hz, 1ms, HDR400, AMD FreeSync Premium Pro',
    preco: 2799,
    category: 'monitores',
    destaque: 'Destaque',
    imagem: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 12,
    nome: 'Monitor 27" 4K IPS 144Hz',
    desc: 'USB-C 90W, HDR600, Delta E < 2, ideal para criadores',
    preco: 1899,
    category: 'monitores',
    destaque: null,
    imagem: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600&auto=format&fit=crop&q=80',
  },
];

// ── DADOS: SERVIÇOS ──────────────────────────────────────────
const servicos = [
  {
    icon: '🔧',
    titulo: 'Manutenção de Computadores',
    desc: 'Diagnóstico completo, identificação de falhas e substituição de componentes defeituosos.',
  },
  {
    icon: '💿',
    titulo: 'Formatação e Instalação',
    desc: 'Windows 10/11, Linux ou macOS. Instalação de drivers, programas e configuração total.',
  },
  {
    icon: '⚡',
    titulo: 'Upgrade de Hardware',
    desc: 'Troca de RAM, SSD, placa de vídeo e muito mais. Deixe seu PC até 3x mais rápido.',
  },
  {
    icon: '🌬️',
    titulo: 'Limpeza Interna',
    desc: 'Remoção de poeira, troca de pasta térmica e higienização completa para melhor desempenho.',
  },
];

// ── UTILITÁRIOS ───────────────────────────────────────────────

function formatarPreco(preco) {
  return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function getElemento(id) {
  return document.getElementById(id);
}

// ── CRIAR ELEMENTOS ──────────────────────────────────────────

function criarBadgeProduto(destaque) {
  if (!destaque) return '';
  return `<div class="produto-badge">${destaque}</div>`;
}

function criarCardProduto(produto) {
  const card = document.createElement('article');
  card.className = 'produto-card fade-in';
  card.dataset.category = produto.category;

  card.innerHTML = `
    <div class="produto-img-wrap">
      <img
        src="${produto.imagem}"
        alt="${produto.nome}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80'"
      />
      ${criarBadgeProduto(produto.destaque)}
    </div>
    <div class="produto-info">
      <h3>${produto.nome}</h3>
      <p class="desc">${produto.desc}</p>
      <div class="produto-footer">
        <div class="produto-preco">
          ${formatarPreco(produto.preco)}
          <span>À vista no PIX</span>
        </div>
        <button
          class="btn-comprar"
          onclick="solicitarOrcamentoProduto('${produto.nome.replace(/'/g, "\\'")}')"
          aria-label="Comprar ${produto.nome}"
        >
          Comprar
        </button>
      </div>
    </div>
  `;

  return card;
}

function criarItemServico(servico) {
  const item = document.createElement('div');
  item.className = 'servico-item fade-in';

  item.innerHTML = `
    <span class="servico-icon" aria-hidden="true">${servico.icon}</span>
    <div>
      <h4>${servico.titulo}</h4>
      <p>${servico.desc}</p>
    </div>
  `;

  return item;
}

// ── RENDERIZAR PRODUTOS ──────────────────────────────────────

function carregarProdutos(category) {
  const categoriaAtiva = category || 'todos';
  const grid = getElemento('produtosGrid');

  if (!grid) return;

  grid.innerHTML = '';

  const filtrados = categoriaAtiva === 'todos'
    ? produtos
    : produtos.filter(p => p.category === categoriaAtiva);

  if (!filtrados.length) {
    grid.innerHTML = `
      <p style="
        color: var(--gray-400);
        grid-column: 1 / -1;
        text-align: center;
        padding: 48px 0;
        font-size: 15px;
      ">
        Nenhum produto encontrado nesta categoria.
      </p>`;
    return;
  }

  filtrados.forEach((produto, index) => {
    const card = criarCardProduto(produto);

    // Animação escalonada
    card.style.transitionDelay = `${index * 60}ms`;
    grid.appendChild(card);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        card.classList.add('visible');
      });
    });
  });
}

// ── RENDERIZAR SERVIÇOS ──────────────────────────────────────

function carregarServicos() {
  const lista = getElemento('servicosList');
  if (!lista) return;

  servicos.forEach((servico, index) => {
    const item = criarItemServico(servico);
    item.style.transitionDelay = `${index * 80}ms`;
    lista.appendChild(item);
  });
}

// ── FILTROS ──────────────────────────────────────────────────

function iniciarFiltros() {
  const tabs = document.querySelectorAll('.filter-btn');
  if (!tabs.length) return;

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      carregarProdutos(btn.dataset.category);
    });
  });
}

// ── NAVBAR ───────────────────────────────────────────────────

function iniciarNavbar() {
  const navbar    = getElemento('navbar');
  const hamburger = getElemento('hamburger');
  const navLinks  = getElemento('navLinks');

  if (!navbar) return;

  const atualizarNavbar = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      return;
    }
    navbar.classList.remove('scrolled');
  };

  window.addEventListener('scroll', atualizarNavbar, { passive: true });
  atualizarNavbar();

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── ANIMAÇÕES POR SCROLL ─────────────────────────────────────

function iniciarAnimacoes() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.contato-card, .feature-item, .servico-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

// ── WHATSAPP ─────────────────────────────────────────────────

function abrirWhatsApp() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function solicitarOrcamentoProduto(nomeProduto) {
  if (!nomeProduto) return;

  const msg = `Olá! Tenho interesse no produto:\n\n*${nomeProduto}*\n\nPoderia me informar disponibilidade e formas de pagamento?`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ── SMOOTH SCROLL PARA LINKS INTERNOS ───────────────────────

function iniciarSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const alvo = document.querySelector(anchor.getAttribute('href'));
      if (!alvo) return;

      e.preventDefault();
      alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ── INICIALIZAÇÃO ────────────────────────────────────────────

function init() {
  iniciarNavbar();
  iniciarSmoothScroll();
  carregarProdutos('todos');
  carregarServicos();
  iniciarFiltros();

  // Animações após renderizar os componentes dinâmicos
  requestAnimationFrame(() => {
    iniciarAnimacoes();
  });
}

document.addEventListener('DOMContentLoaded', init);
