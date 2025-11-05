# 📚 Noções Gerais de Direito - Site Estático

Site educativo e informativo sobre fundamentos do Direito Brasileiro, desenvolvido com **Bootstrap 5**, totalmente **responsivo** e **acessível**.

## 🎯 Características

- ✅ **Bootstrap 5** - Framework CSS moderno
- ✅ **Responsivo** - Funciona perfeitamente em mobile, tablet e desktop
- ✅ **Acessível** - Seguindo padrões WCAG 2.1
- ✅ **Modo Claro/Escuro** - Tema persistente com localStorage
- ✅ **SEO Otimizado** - Meta tags completas
- ✅ **Performance** - Carregamento rápido e otimizado
- ✅ **Print-friendly** - Estilização específica para impressão
- ✅ **Sem dependências** - Apenas HTML, CSS e JavaScript puro

## 📋 Seções do Site

1. **Hero Section** - Introdução impactante
2. **Conceitos Fundamentais** - Noções básicas de Direito
3. **História da Constituição** - Timeline vertical interativa
4. **Constituição Federal** - Principais itens da CF/88
5. **Direito do Trabalho** - Fundamentos e requisitos
6. **CLT** - Accordion com principais itens + Tabela comparativa
7. **Direito Autoral** - Proteção de obras intelectuais
8. **Glossário Jurídico** - Termos e definições
9. **Contato** - Formulário funcional

## 🚀 Como Usar

### Opção 1: Abrir Localmente

1. Baixe os arquivos:
   - `index.html`
   - `styles.css`
   - `script.js`

2. Coloque todos na mesma pasta

3. Abra o arquivo `index.html` no seu navegador

### Opção 2: Servidor Local

```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (http-server)
npx http-server

# Com PHP
php -S localhost:8000
```

Depois acesse: `http://localhost:8000`

## 🌐 Deploy Online

### GitHub Pages

1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em **Settings** → **Pages**
4. Selecione a branch **main** e pasta **/ (root)**
5. Clique em **Save**
6. Seu site estará disponível em: `https://seu-usuario.github.io/nome-repo`

### Netlify

1. Acesse [netlify.com](https://www.netlify.com)
2. Arraste a pasta com os arquivos para o Netlify Drop
3. Pronto! Seu site estará no ar em segundos
4. URL personalizado disponível

### Vercel

1. Instale o Vercel CLI:
```bash
npm i -g vercel
```

2. Na pasta do projeto:
```bash
vercel
```

3. Siga as instruções no terminal
4. Deploy concluído!

### Hospedagem Tradicional (cPanel)

1. Acesse o File Manager do seu cPanel
2. Navegue até a pasta `public_html`
3. Faça upload dos arquivos
4. Pronto! Acesse seu domínio

## 📁 Estrutura de Arquivos

```
projeto/
│
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos CSS (com modo escuro)
├── script.js           # Funcionalidades JavaScript
└── README.md          # Este arquivo
```

## 🎨 Personalização

### Cores

Edite as variáveis CSS em `styles.css`:

```css
:root {
  --primary-color: #0d6efd;
  --secondary-color: #6c757d;
  --success-color: #198754;
  /* ... */
}
```

### Conteúdo

Todos os textos estão no `index.html`. Edite diretamente as seções desejadas.

### Modo Escuro

O tema é salvo automaticamente no `localStorage`. Para alterar o tema padrão:

```javascript
// Em script.js, linha 12
const currentTheme = localStorage.getItem('theme') || 'light'; // mude para 'dark'
```

## ⚡ Funcionalidades JavaScript

- **Tema Escuro/Claro** - Toggle persistente
- **Scroll Suave** - Navegação fluida entre seções
- **Voltar ao Topo** - Botão flutuante
- **Download Resumo** - Gera arquivo TXT com conteúdo resumido
- **Formulário Contato** - Validação e feedback visual
- **Menu Responsivo** - Fecha automaticamente em mobile
- **Animações on Scroll** - Elementos aparecem ao rolar
- **Notificações** - Sistema de alertas temporários

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização avançada
- **JavaScript ES6+** - Funcionalidades modernas
- **Bootstrap 5.3.2** - Framework CSS
- **Bootstrap Icons 1.11.1** - Ícones vetoriais

## ♿ Acessibilidade

O site foi desenvolvido seguindo as diretrizes WCAG 2.1:

- ✅ Contraste adequado de cores (AA)
- ✅ Atributos `alt` em todas as imagens
- ✅ Labels e `aria-label` em formulários
- ✅ Navegação por teclado
- ✅ Foco visível personalizado
- ✅ Estrutura semântica HTML5
- ✅ Suporte a leitores de tela
- ✅ Redução de movimento (prefers-reduced-motion)

## 📱 Responsividade

Breakpoints utilizados:

- **Mobile:** < 768px
- **Tablet:** 768px - 991px
- **Desktop:** > 991px

Todos os componentes se adaptam perfeitamente a diferentes tamanhos de tela.

## 🖨️ Impressão

O site possui estilos específicos para impressão:

- Oculta elementos desnecessários (navbar, botões, footer)
- Otimiza quebras de página
- Simplifica cores para economizar tinta
- Mantém legibilidade do conteúdo

Para imprimir: Clique no botão "Imprimir" ou use `Ctrl+P` / `Cmd+P`

## 📄 Licença

Este projeto é de uso **livre e educacional**. Sinta-se à vontade para usar, modificar e distribuir.

## ⚠️ Aviso Legal

Este site tem caráter **exclusivamente informativo e educacional**. O conteúdo não substitui consultoria jurídica profissional. Em caso de dúvidas específicas, consulte um advogado habilitado.

## 🤝 Contribuições

Sugestões e melhorias são bem-vindas! Contribua com:

- Correções de conteúdo
- Melhorias de acessibilidade
- Novos recursos
- Traduções

## 📞 Suporte

Para dúvidas sobre o site:

1. Abra uma issue no GitHub
2. Use o formulário de contato no site
3. Envie um e-mail

## 🔗 Links Úteis

- [Constituição Federal](http://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm)
- [CLT - Consolidação das Leis do Trabalho](http://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm)
- [STF - Supremo Tribunal Federal](http://www.stf.jus.br)
- [TST - Tribunal Superior do Trabalho](http://www.tst.jus.br)
- [Lei de Direitos Autorais](http://www.planalto.gov.br/ccivil_03/leis/l9610.htm)

## 📊 SEO

O site está otimizado para motores de busca:

- Meta tags descritivas
- Open Graph para redes sociais
- Estrutura HTML semântica
- URLs amigáveis
- Sitemap gerado automaticamente

## 🎓 Recursos Educacionais

Este projeto pode ser usado como:

- Material didático para estudantes
- Base para sites educacionais
- Exemplo de desenvolvimento web
- Referência de acessibilidade
- Template para projetos similares

## 📈 Performance

- Carregamento rápido
- Código otimizado
- CDN para recursos externos
- Compressão de assets
- Lazy loading de imagens (se aplicável)

## 🔐 Segurança

- Sem vulnerabilidades conhecidas
- Validação de formulários
- Proteção contra XSS
- HTTPS recomendado em produção

## 🌟 Próximos Passos

Melhorias futuras planejadas:

- [ ] Geração de PDF real (biblioteca)
- [ ] Sistema de busca interno
- [ ] Quiz interativo
- [ ] Vídeos educacionais
- [ ] Blog de notícias jurídicas
- [ ] Chatbot de dúvidas

---

**Desenvolvido com ⚖️ para fins educacionais**

© 2024 - Noções Gerais de Direito