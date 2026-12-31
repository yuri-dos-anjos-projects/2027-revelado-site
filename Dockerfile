# =============================================================================
#  2027 Revelado: página de vendas e cartas do ano, estáticas em nginx.
#  Mesmo arranjo da /2027-grupo (Coolify, Build Pack Dockerfile, porta 80).
#  O site/ sai de `python montar.py`; não editar à mão.
# =============================================================================
FROM nginx:1.27-alpine

RUN rm -rf /usr/share/nginx/html/*
COPY site/ /usr/share/nginx/html/
COPY super-audios/ /usr/share/nginx/html/super-audios/
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Travas: sem WhatsApp comercial ou com arquivo que não pode sair, não publica.
# Os marcadores #PREENCHER-WHATSAPP-COMERCIAL do HTML são trocados pelo config.js quando a página abre.
RUN grep -Eq 'numero: *"55[0-9]{10,11}"' /usr/share/nginx/html/config.js \
 && test -f /usr/share/nginx/html/cartas/index.html \
 && ! find /usr/share/nginx/html -name 'chave*' | grep -q .

RUN nginx -t

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
