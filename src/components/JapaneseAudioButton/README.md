# Botão de áudio japonês

## Implementação

`JapaneseAudioButton.tsx` encapsula o botão de reprodução e usa a API `speechSynthesis` do navegador com o idioma `ja-JP`. Sem uma velocidade explicitamente definida pela atividade, usa a preferência de áudio do perfil. O componente informa quando a API não está disponível.

## Decisão

O mesmo controle é reutilizado em lições, revisão e práticas para manter uma interação consistente e evitar duplicar a integração de voz.

## Limite

A voz é sintetizada pelo dispositivo; disponibilidade, sotaque e qualidade variam por navegador e sistema. O componente não representa gravação de falante nativo.
