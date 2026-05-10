# 💌 Homenagem Dia das Mães — Guia de Imagens

## Como usar

1. Abra a pasta no VS Code
2. Coloque suas fotos dentro da pasta `/images`
3. Renomeie as fotos conforme a tabela abaixo
4. Abra `index.html` no navegador (ou use a extensão Live Server no VS Code)

---

## 📸 Guia de Imagens

| Arquivo              | Onde aparece                        | Tamanho ideal       | Dica                          |
|----------------------|-------------------------------------|---------------------|-------------------------------|
| `hero-bg.jpg`        | Tela de abertura (fullscreen)       | 1920×1080px mín.    | Foto impactante, ampla        |
| `familia1.jpg`       | Primeira foto fullscreen            | 1920×1200px         | Família reunida               |
| `infancia1.jpg`      | Grid duplo — esquerda               | 900×700px           | Foto de infância              |
| `infancia2.jpg`      | Grid duplo — direita                | 900×700px           | Momento espontâneo            |
| `mae1.jpg`           | Foto fullscreen com citação         | 1920×1080px mín.    | Foto com sua mãe              |
| `polaroid1.jpg`      | Polaroid 1                          | 600×600px (quadrada)| Momento alegre                |
| `polaroid2.jpg`      | Polaroid 2                          | 600×600px (quadrada)| Passeio ou viagem             |
| `polaroid3.jpg`      | Polaroid 3                          | 600×600px (quadrada)| Sua mãe sorrindo              |
| `mae2.jpg`           | Grid lado a lado — esquerda         | 800×1100px          | Retrato vertical              |
| `familia2.jpg`       | Grid lado a lado — direita          | 1100×800px          | Família reunida               |
| `antiga1.jpg`        | Foto vintage (sépia automático)     | 1920×1080px mín.    | Foto antiga / nostálgica      |
| `grid1.jpg`          | Grid trio — 1ª coluna               | 700×700px           | Detalhe: mãos, abraço         |
| `grid2.jpg`          | Grid trio — 2ª coluna               | 700×700px           | Momento feliz                 |
| `grid3.jpg`          | Grid trio — 3ª coluna               | 700×700px           | Celebração ou aniversário     |
| `final-bg.jpg`       | Tela final (frase de fechamento)    | 1920×1080px mín.    | A foto mais bonita de todas   |

---

## 💡 Dicas

- **Formatos aceitos:** JPG, JPEG, PNG, WebP — todos funcionam
- **Qualidade:** Prefira fotos com boa resolução. O efeito parallax fica mais bonito em fotos com "espaço" (sem muita coisa nas bordas)
- **Sem foto ainda?** O site mostra um placeholder com a paleta de cores. Você pode adicionar as fotos depois
- **Hospedagem:** O site está pronto para ser publicado no GitHub Pages, Netlify ou Vercel — basta arrastar a pasta

---

## 🎨 Personalização rápida

Para alterar o **nome do destinatário** ou **texto da carta**, edite o arquivo `index.html`.
Os blocos de texto estão dentro das tags `<p class="text-body">` e `<p class="text-large">`.

Para alterar **cores**, edite as variáveis no topo de `style.css`:
```css
--color-terra:  #7b4b3a;  /* tom quente / terracota */
--color-mist:   #c9d6df;  /* azul névoa / destaque suave */
```
