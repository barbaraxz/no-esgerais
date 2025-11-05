/**
 * NOÇÕES GERAIS DE DIREITO - JAVASCRIPT
 * Funcionalidades: Modo escuro, scroll suave, voltar ao topo, PDF, formulário
 */

// ===================================
// THEME TOGGLE (Modo Claro/Escuro)
// ===================================

const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const htmlElement = document.documentElement;

// Carregar tema salvo
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  if (theme === 'dark') {
    themeIcon.classList.remove('bi-moon-fill');
    themeIcon.classList.add('bi-sun-fill');
    themeToggle.setAttribute('aria-label', 'Alternar para modo claro');
  } else {
    themeIcon.classList.remove('bi-sun-fill');
    themeIcon.classList.add('bi-moon-fill');
    themeToggle.setAttribute('aria-label', 'Alternar para modo escuro');
  }
}

// ===================================
// SMOOTH SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Ignorar links vazios ou apenas "#"
    if (href === '#' || href === '') {
      e.preventDefault();
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navbarHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Fechar menu mobile após clicar
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    }
  });
});

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopButton.classList.add('show');
  } else {
    backToTopButton.classList.remove('show');
  }
});

backToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ===================================
// NAVBAR BACKGROUND ON SCROLL
// ===================================

const navbar = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('shadow');
  } else {
    navbar.classList.remove('shadow');
  }
});

// ===================================
// DOWNLOAD PDF FUNCTIONALITY
// ===================================

document.getElementById('downloadPDF').addEventListener('click', async () => {
  try {
    // Mostrar loading
    const btn = document.getElementById('downloadPDF');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Gerando PDF...';
    btn.disabled = true;

    // Criar conteúdo do PDF
    const content = generatePDFContent();
    
    // Criar blob e download
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'resumo-nocoes-direito.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Restaurar botão
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.disabled = false;
      
      // Mostrar mensagem de sucesso
      showNotification('Resumo baixado com sucesso!', 'success');
    }, 1000);
  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    showNotification('Erro ao gerar resumo. Tente novamente.', 'danger');
    
    const btn = document.getElementById('downloadPDF');
    btn.innerHTML = '<i class="bi bi-file-earmark-pdf-fill"></i> Baixar Resumo (PDF)';
    btn.disabled = false;
  }
});

function generatePDFContent() {
  return `
╔═══════════════════════════════════════════════════════════╗
║         NOÇÕES GERAIS DE DIREITO - RESUMO                 ║
╚═══════════════════════════════════════════════════════════╝

═══════════════════════════════════════════════════════════
1. CONCEITOS FUNDAMENTAIS
═══════════════════════════════════════════════════════════

DIREITO
• Conjunto de normas que regulam a vida em sociedade
• Estabelece regras de conduta e garantias
• Define direitos e deveres dos cidadãos

DIREITO PÚBLICO
• Relações entre Estado e particulares
• Inclui: Constitucional, Administrativo, Penal, Tributário

DIREITO PRIVADO
• Relações entre particulares
• Inclui: Civil, Comercial, Consumidor, Trabalho

FONTES DO DIREITO
• Lei (principal fonte)
• Costume
• Jurisprudência
• Doutrina

═══════════════════════════════════════════════════════════
2. CONSTITUIÇÃO FEDERAL DE 1988
═══════════════════════════════════════════════════════════

DIREITOS FUNDAMENTAIS
✓ Vida e dignidade humana
✓ Liberdade de expressão
✓ Igualdade perante a lei
✓ Propriedade privada
✓ Inviolabilidade de domicílio
✓ Liberdade de locomoção

DIREITOS SOCIAIS
✓ Educação e saúde
✓ Trabalho e previdência
✓ Moradia e alimentação
✓ Lazer e segurança
✓ Proteção à maternidade

ORGANIZAÇÃO DO ESTADO
• República Federativa
• Três Poderes: Executivo, Legislativo, Judiciário
• Princípios: Soberania, cidadania, dignidade

═══════════════════════════════════════════════════════════
3. DIREITO DO TRABALHO
═══════════════════════════════════════════════════════════

REQUISITOS DA RELAÇÃO DE EMPREGO
• Pessoalidade
• Subordinação
• Onerosidade
• Não eventualidade

JORNADA DE TRABALHO
• Máximo: 8h diárias / 44h semanais
• Hora extra: Mínimo 50% sobre hora normal
• Intervalo: 1 a 2 horas (jornadas > 6h)
• Descanso semanal: 24h consecutivas

PRINCIPAIS DIREITOS
✓ FGTS (8% do salário)
✓ 13º salário
✓ Férias remuneradas + 1/3
✓ Aviso prévio
✓ Seguro-desemprego
✓ Licença-maternidade e paternidade
✓ Vale-transporte
✓ Descanso semanal remunerado

═══════════════════════════════════════════════════════════
4. CLT - CONSOLIDAÇÃO DAS LEIS DO TRABALHO
═══════════════════════════════════════════════════════════

SALÁRIO E REMUNERAÇÃO
• Salário-mínimo: Fixado em lei
• Piso salarial: Categoria profissional
• Equiparação salarial: Mesma função = mesmo salário
• Irredutibilidade: Não pode ser reduzido

FÉRIAS
• Período aquisitivo: 12 meses
• Duração: 30 dias
• Remuneração: Salário + 1/3
• Fracionamento: Até 3 períodos

13º SALÁRIO
• Gratificação natalina
• Valor: 1/12 por mês trabalhado
• Pagamento: 1ª parcela até 30/11, 2ª até 20/12

RESCISÃO DO CONTRATO
Sem justa causa:
  • Aviso prévio
  • Saldo de salário
  • Férias proporcionais
  • 13º proporcional
  • FGTS + 40% de multa

═══════════════════════════════════════════════════════════
5. DIREITO AUTORAL
═══════════════════════════════════════════════════════════

O QUE PROTEGE
• Obras literárias (livros, artigos)
• Obras musicais (músicas, composições)
• Obras artísticas (pinturas, fotografias)
• Obras audiovisuais (filmes, vídeos)

DIREITOS MORAIS
• Paternidade da obra
• Integridade (impedir modificações)
• Inédito (publicar ou não)
• Retirada de circulação
• Inalienáveis e irrenunciáveis

DIREITOS PATRIMONIAIS
• Reprodução
• Distribuição e comercialização
• Tradução e adaptação
• Comunicação ao público
• Transferíveis e renunciáveis
• Duração: 70 anos após morte do autor

═══════════════════════════════════════════════════════════
6. GLOSSÁRIO JURÍDICO
═══════════════════════════════════════════════════════════

JURISPRUDÊNCIA
Conjunto de decisões reiteradas dos tribunais sobre 
determinado tema.

SÚMULA
Enunciado que resume o entendimento consolidado de um 
tribunal.

MANDADO DE SEGURANÇA
Ação judicial para proteger direito líquido e certo violado 
por autoridade pública.

HABEAS CORPUS
Remédio constitucional para proteger a liberdade de locomoção.

INCONSTITUCIONALIDADE
Quando uma lei contraria a Constituição Federal.

PRESCRIÇÃO
Perda do direito de ação pelo decurso do tempo.

DECADÊNCIA
Extinção de um direito pelo não exercício no prazo legal.

SENTENÇA
Decisão do juiz que põe fim ao processo.

RECURSO
Meio de impugnar decisão judicial em instância superior.

═══════════════════════════════════════════════════════════

OBSERVAÇÃO IMPORTANTE:
Este material tem caráter exclusivamente informativo e 
educacional. Não substitui consultoria jurídica profissional. 
Em caso de dúvidas específicas, consulte um advogado.

═══════════════════════════════════════════════════════════
© 2024 Noções Gerais de Direito
Material educativo para estudos
═══════════════════════════════════════════════════════════
  `.trim();
}

// ===================================
// CONTACT FORM
// ===================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Validação básica
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const assunto = document.getElementById('assunto').value;
  const mensagem = document.getElementById('mensagem').value.trim();
  
  if (!nome || !email || !assunto || !mensagem) {
    showFormMessage('Por favor, preencha todos os campos.', 'danger');
    return;
  }
  
  if (!isValidEmail(email)) {
    showFormMessage('Por favor, insira um e-mail válido.', 'danger');
    return;
  }
  
  // Simular envio (em produção, aqui você faria uma requisição AJAX)
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    showFormMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    contactForm.reset();
    submitBtn.innerHTML = originalHTML;
    submitBtn.disabled = false;
  }, 1500);
});

function showFormMessage(message, type) {
  formMessage.className = `alert alert-${type}`;
  formMessage.textContent = message;
  formMessage.style.display = 'block';
  
  setTimeout(() => {
    formMessage.style.display = 'none';
  }, 5000);
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
  notification.style.cssText = 'z-index: 9999; min-width: 300px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);';
  notification.setAttribute('role', 'alert');
  notification.innerHTML = `
    <div class="d-flex align-items-center">
      <i class="bi bi-${type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'} me-2"></i>
      <div>${message}</div>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Animar entrada
  setTimeout(() => {
    notification.style.animation = 'slideDown 0.3s ease-out';
  }, 10);
  
  // Remover após 3 segundos
  setTimeout(() => {
    notification.style.animation = 'slideUp 0.3s ease-out';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Adicionar animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translate(-50%, -100%);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  }
  
  @keyframes slideUp {
    from {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    to {
      opacity: 0;
      transform: translate(-50%, -100%);
    }
  }
`;
document.head.appendChild(style);

// ===================================
// ACCORDION AUTO-CLOSE
// ===================================

// Fechar outros accordions ao abrir um novo
const accordionButtons = document.querySelectorAll('.accordion-button');
accordionButtons.forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-bs-target');
    const allCollapses = document.querySelectorAll('.accordion-collapse');
    
    allCollapses.forEach(collapse => {
      if (collapse.id !== targetId.replace('#', '')) {
        const bsCollapse = bootstrap.Collapse.getInstance(collapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });
});

// ===================================
// LAZY LOADING IMAGES (se houver)
// ===================================

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });
  
  const lazyImages = document.querySelectorAll('img.lazy');
  lazyImages.forEach(img => imageObserver.observe(img));
}

// ===================================
// ANALYTICS & TRACKING (opcional)
// ===================================

// Rastrear cliques em links externos
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.addEventListener('click', (e) => {
    console.log('Link externo clicado:', e.target.href);
    // Aqui você pode adicionar código de analytics (Google Analytics, etc)
  });
});

// ===================================
// ACCESSIBILITY IMPROVEMENTS
// ===================================

// Adicionar indicador de foco personalizado
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// ===================================
// CONSOLE MESSAGE
// ===================================

console.log('%c🎓 Noções Gerais de Direito', 'color: #0d6efd; font-size: 20px; font-weight: bold;');
console.log('%cMaterial educativo e informativo', 'color: #6c757d; font-size: 14px;');
console.log('%c⚖️ Desenvolvido com foco em acessibilidade e usabilidade', 'color: #198754; font-size: 12px;');

// ===================================
// INITIALIZE ON LOAD
// ===================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Site carregado com sucesso!');
  
  // Adicionar animação aos elementos ao scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeIn 0.6s ease-out';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.card, .timeline-item').forEach(el => {
    observer.observe(el);
  });
});