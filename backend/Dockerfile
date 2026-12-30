FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ToDoApp.csproj ./
RUN dotnet restore ToDoApp.csproj

COPY . .
RUN dotnet publish ToDoApp.csproj -c Release --no-restore -o /publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
COPY --from=build /publish /app

WORKDIR /data
RUN chown app:app /data
USER app

ENV ASPNETCORE_HTTP_PORTS=8080
ENV ApplyMigrationsOnStartup=true
EXPOSE 8080

ENTRYPOINT ["dotnet", "/app/ToDoApp.dll"]
