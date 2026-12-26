FROM python:3.12-slim AS build
WORKDIR /docs
COPY requirements-docs.txt .
RUN pip install --no-cache-dir -r requirements-docs.txt
COPY mkdocs.yml .
COPY docs ./docs
COPY overrides ./overrides
RUN python -m mkdocs build --strict --site-dir /out

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /out/ /usr/share/nginx/html/
COPY downloads/ /usr/share/nginx/html/downloads/
EXPOSE 80
