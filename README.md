# SOM VIX
Site musical responsivo, com catálogo e painel de publicação no Supabase.

## Publicação
GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root).

## Biblioteca Google Drive
O site consulta o catálogo automaticamente ao abrir. Para ativar, crie a subpasta SOM VIX PUBLICO dentro da pasta de músicas privada. Coloque diretamente nela somente áudios autorizados e compartilhe esses arquivos como leitor com qualquer pessoa com o link. Não compartilhe a pasta raiz.
Nas configurações do Apps Script, salve a propriedade de script PASTA_RAIZ com o ID da pasta principal. Substitua Código.gs por Catalogo.gs deste repositório. Salve e teste a implantação como privada primeiro. Confirme que a resposta contém som-vix-publico-v1 e somente faixas destinadas à publicação. Atualize a mesma implantação para qualquer pessoa, executando como proprietário. Nunca publique a versão antiga que percorre pastas privadas.
Até 1000 faixas por consulta. O player do Google pode exigir um toque adicional.
