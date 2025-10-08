# ECS + Terraform Deployment
This setup deploys a Node.js + MongoDB Atlas app on ECS (EC2 launch type) with:
- S3 + DynamoDB Terraform backend
- ECS EC2 + ALB + ECR
- Node.js app containerized and pulled from ECR

## Steps

### 1. Build & Push Docker Image: Replace <ACCOUNT_ID> with your AWS ACCOUNT ID
```bash
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com
docker build -t nodejs-app ./app
docker tag nodejs-app:latest <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com/anubhav/nodejs-repo:latest
docker push <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com/anubhav/nodejs-repo:latest
```

### 2. Initialize Terraform
```bash
cd terraform
terraform init
terraform apply -auto-approve
```

### 3. Access Application
Open the ALB DNS from Terraform output:
```bash
terraform output alb_dns
```

Visit: http://<alb_dns>
