using Microsoft.EntityFrameworkCore;

namespace RationsControl.Data
{
  public class RationsContext : DbContext
  {
    // Constructor obligatorio para recibir la cadena de conexión desde la API
    public RationsContext(DbContextOptions<RationsContext> options) : base(options)
    {
    }

    public DbSet<Branch> Branches { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Ration> Rations { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
      base.OnModelCreating(modelBuilder);

      // Modificar el nombre para que las tablas salgan en singular
      modelBuilder.Entity<Branch>().ToTable("Branch");
      modelBuilder.Entity<User>().ToTable("User");
      modelBuilder.Entity<Ration>().ToTable("Ration");

      // Evitar el error de múltiples rutas de borrado en cascada en SQL Server
      modelBuilder.Entity<Ration>()
          .HasOne(r => r.User)
          .WithMany()
          .HasForeignKey(r => r.UserId)
          .OnDelete(DeleteBehavior.Restrict);

      modelBuilder.Entity<Ration>()
          .HasOne(r => r.Branch)
          .WithMany()
          .HasForeignKey(r => r.BranchId)
          .OnDelete(DeleteBehavior.Restrict);
    }
  }
}
