# Używamy tylko fazy serwowania Nginx
FROM nginx:alpine

# WAŻNE: Kopiujemy tylko skompilowany katalog 'build'
# Musi znajdować się obok Dockerfile na EC2
COPY build /usr/share/nginx/html

# Kopiowanie niestandardowej konfiguracji Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Domyślny port Nginx
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
