using Microsoft.EntityFrameworkCore;
using RationsControl.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Configurar política de CORS para permitir peticiones desde Angular
var myAllowSpecificOrigins = "_myAllowSpecificOrigins";
builder.Services.AddCors(options =>
{
  options.AddPolicy(name: myAllowSpecificOrigins,
      policy =>
      {
        policy.WithOrigins("http://localhost:4200") // Puerto por defecto de Angular
                .AllowAnyHeader()
                .AllowAnyMethod();
      });
});

// 2. Registrar DbContext con SQL Server
builder.Services.AddDbContext<RationsContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// 3. Aplicar migraciones automáticamente al iniciar la API
using (var scope = app.Services.CreateScope())
{
  var context = scope.ServiceProvider.GetRequiredService<RationsContext>();
  context.Database.Migrate();
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
  app.UseSwagger();
  app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// 4. Activar middleware de CORS (debe ir ANTES de UseAuthorization)
app.UseCors(myAllowSpecificOrigins);

app.UseAuthorization();

app.MapControllers();

app.Run();
