using ToDoApp.Users;

namespace ToDoApp.Projects;

public class ProjectsToUsers
{
    public int Id { get; set; }

    public int ProjectId { get; set; }

    public int UserId { get; set; }

    // Navigation properties

    public Project Project { get; set; } = null!;

    public User User { get; set; } = null!;
}
