FROM php:8.3-apache

COPY . /var/www/html/

# Captured engagement data is written OUTSIDE the web root (never served).
ENV PRETEXT_DATA_DIR=/var/pretext-data

RUN mkdir -p /var/pretext-data \
    && chown -R www-data:www-data /var/www/html /var/pretext-data \
    && chmod 700 /var/pretext-data \
    && a2enmod rewrite headers \
    && sed -ri 's!AllowOverride None!AllowOverride All!g' /etc/apache2/apache2.conf

EXPOSE 80
