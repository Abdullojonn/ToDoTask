namespace ToDoApp.Tasks;

using ToDoApp.Projects;
using ToDoApp.Users;

public class TodoTask
{
    public int Id { get; set; }

    public string Title { get; set; } = "";

    public DateTime CreatedAt { get; set; }

    public DateTime DeadLine { get; set; }

    public bool Done { get; set; }

    public int UserId { get; set;}

    public string? Description { get; set; }

    public int? ProjectId { get; set; }

    // Navigation property
    public User User { get; set; } = null!;

    public Project? Project { get; set; } = null!;
}
