# Use the official lightweight Nginx image
FROM nginx:alpine

# Remove the default Nginx website files
RUN rm -rf /usr/share/nginx/html/*

# Copy our custom Nginx configuration
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

# Copy the Next.js static export into Nginx
COPY website/AWS-flow-react-website/out/ /usr/share/nginx/html/

# Document that the container listens on port 80
EXPOSE 80