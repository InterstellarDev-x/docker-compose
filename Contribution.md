Install by Docker

------> create a network -> docker  network create user_network
-----> Run postgres locally via -> docker run --name postgr  -d  --network user_network  -e POSTGRES_PASSWORD=mysecretpassword -p 5432:5432 postgres

--> you have to build the image => docker build  --network=host   -t project  .  
--> now run the image => docker run -p 3000:3000 --network user_network project