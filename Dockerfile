FROM nginx:alpine

COPY index.html 404.html favicon.ico site.webmanifest robots.txt sitemap.xml /usr/share/nginx/html/
COPY services.html products.html industries.html about.html contact.html privacy.html /usr/share/nginx/html/
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY assets /usr/share/nginx/html/assets
COPY v3 /usr/share/nginx/html/v3

COPY nginx.conf /etc/nginx/conf.d/default.conf
