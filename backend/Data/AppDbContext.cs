using Microsoft.EntityFrameworkCore;
using ToDoApp.Tasks;
using ToDoApp.Users;
using ToDoApp.Projects;

namespace ToDoApp.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<TodoTask> Tasks => Set<TodoTask>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<ProjectsToUsers> ProjectsToUsers => Set<ProjectsToUsers>();
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {

        modelBuilder.Entity<User>().ToTable("users");

        modelBuilder.Entity<User>()
            .Property(user => user.Name)
            .IsRequired();

        modelBuilder.Entity<User>()
            .Property(user => user.Password)
            .IsRequired();

        modelBuilder.Entity<User>()
            .Property(user => user.LastName)
            .IsRequired();

        modelBuilder.Entity<User>()
            .HasIndex(user => user.Name)
            .IsUnique();

        modelBuilder.Entity<User>()
            .Property(user => user.Role)
            .HasConversion<string>()
            .HasMaxLength(20)
            .HasDefaultValue(UserRole.SimpleUser);



        modelBuilder.Entity<TodoTask>().ToTable("tasks");

        modelBuilder.Entity<TodoTask>()
            .Property(task => task.Title)
            .IsRequired();

        modelBuilder.Entity<TodoTask>()
            .Property(task => task.DeadLine)
            .IsRequired();

        modelBuilder.Entity<TodoTask>()
            .Property(task => task.Description)
            .HasMaxLength(1000);

        modelBuilder.Entity<TodoTask>()
            .HasOne(task => task.User)
            .WithMany(user => user.Tasks)
            .HasForeignKey(task => task.UserId)
            .OnDelete(DeleteBehavior.Restrict);



        modelBuilder.Entity<Project>().ToTable("projects");

        modelBuilder.Entity<Project>()
            .HasOne(project => project.Owner)
            .WithMany()
            .HasForeignKey(project => project.OwnerId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Project>()
            .HasMany(project => project.Tasks)
            .WithOne(task => task.Project)
            .HasForeignKey(task => task.ProjectId)
            .OnDelete(DeleteBehavior.Restrict);


        modelBuilder.Entity<ProjectsToUsers>().ToTable("projects_to_users");

        modelBuilder.Entity<ProjectsToUsers>()
            .HasOne(ptu => ptu.Project)
            .WithMany(project => project.Users)
            .HasForeignKey(ptu => ptu.ProjectId);

        modelBuilder.Entity<ProjectsToUsers>()
            .HasOne(ptu => ptu.User)
            .WithMany(user => user.Projects)
            .HasForeignKey(ptu => ptu.UserId);

    }
}
