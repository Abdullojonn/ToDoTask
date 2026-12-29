using ToDoApp.Tasks;
using ToDoApp.Users;

namespace ToDoApp.Projects;

public class Project
{
    public int Id { get; set; }

    public string Title { get; set; } = "";

    public string? Description { get; set; }

    public DateTime CreatedAt { get; set; }

    public int OwnerId { get; set; }

    // Navigation properties
    public User Owner { get; set; } = null!;

    public List<TodoTask> Tasks { get; set; } = new();

    public List<ProjectsToUsers> Users { get; set; } = new();
}
