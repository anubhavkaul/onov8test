terraform {
  backend "s3" {
    bucket         = "onov8test-tfstate"
    key            = "ecs-nodeapp/terraform.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "anubhav-terraform-locks"
    encrypt        = true
  }
}
