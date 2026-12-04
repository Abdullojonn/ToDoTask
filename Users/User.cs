using ToDoApp.Projects;
using ToDoApp.Tasks;
namespace ToDoApp.Users;

public class User()
{
    public int Id { get; set; }

    public string Name { get; set; } = "";

    public string LastName { get; set; } = "";

    public string Password { get; set; } = "";

    public UserRole Role { get; set; } = UserRole.SimpleUser;


    // Navigation property
    public List<TodoTask> Tasks { get; set; } = new();

    public List<ProjectsToUsers> Projects { get; set; } = new();

}
