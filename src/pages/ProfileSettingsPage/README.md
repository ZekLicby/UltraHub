# Perfil e configurações de aprendizagem

## Objetivo

Implementar a prancheta Perfil e configurações de `untitled.pen` dentro do tema e da composição de navegação já usados pelo UltraHub.

## Decisões de implementação

- Exibir o nome fornecido pelo AppShell; não inventar email, plano pago ou dados de conta inexistentes.
- Oferecer meta diária, idioma e trilha atual com base no conteúdo que realmente existe no projeto.
- Permitir romaji oculto por padrão ou dica temporária sob demanda.
- Tornar a velocidade de áudio ajustável e controlar se o áudio deve aparecer antes da revelação no SRS.
- Integrar tema claro/escuro/sistema com `useTheme`, mantendo os tokens azuis existentes.
- Aplicar escala tipográfica, contraste reforçado e redução de movimento usando as preferências existentes.

## O que foi feito

- `ProfileSettingsPage.tsx` reúne dados locais do perfil, meta, idioma, apoio de leitura, áudio, tema e acessibilidade.
- `preferences.ts` valida, persiste e aplica as preferências em `ultrahub-japanese-preferences`, preservando compatibilidade com a opção antiga de texto maior.
- `AppShell` fornece o usuário às rotas filhas pelo contexto do `Outlet`.
- `ProfileSettingsPage.module.css` organiza os controles em duas colunas no desktop e uma coluna no mobile.

## Limites atuais

As preferências são guardadas neste navegador. O cadastro não contém email nem perfil remoto. A velocidade se aplica à síntese de fala disponível no navegador, que pode variar por dispositivo.
