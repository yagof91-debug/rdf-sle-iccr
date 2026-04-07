# 🚀 Guia de Lançamento Play Store - YF Engenharia

Este guia ajuda você a transformar o seu Relatório Digital em um App oficial da Play Store.

## 1. Criar Conta de Desenvolvedor Google
Para publicar apps, o Google exige uma conta de desenvolvedor:
1. Acesse: [Google Play Console](https://play.google.com/console/signup)
2. Faça login com um e-mail da empresa.
3. Pague a taxa única de **U$ 25** (Cartão de Crédito Internacional).
4. Complete a verificação de identidade (RG/CNH).

## 2. Hospedagem (Deploy)
O App **DEVE** estar em um link `https://` para o Google aceitar.
- Recomendação: [Vercel](https://vercel.com) ou [Netlify](https://netlify.com). É gratuito e super rápido.
- O link final será algo como: `https://rdf-yfengenharia.vercel.app`

## 3. Gerar o Aplicativo (O "Envelope" Android)
Usaremos uma ferramenta do Google chamada **Bubblewrap**. Quando você estiver pronto no computador, rode os comandos:

```bash
# Instalar a ferramenta
npm install -g @bubblewrap/cli

# Iniciar o projeto Android (Siga as perguntas na tela)
bubblewrap init --manifest=https://seu-link-final.com/manifest.webmanifest

# Gerar o arquivo de upload (.aab)
bubblewrap build
```

## 4. Chave de Segurança (Importante)
Após o `bubblewrap init`, ele vai gerar uma chave chamada `SHA-256`. 
**Me mande essa chave aqui no chat** para eu atualizar o arquivo `assetlinks.json` do seu projeto. Isso removerá a barra do navegador de dentro do App!

---
*YF Engenharia - Tecnologia em Campo*
