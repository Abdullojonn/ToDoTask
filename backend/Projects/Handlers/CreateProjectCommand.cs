using ToDoApp.Tasks;
using ToDoApp.Users;

namespace ToDoApp.Projects.Handlers;

public class CreateProjectCommand()
{
    public string Title {get; set;} = string.Empty;
    public string? Description {get; set;}
}