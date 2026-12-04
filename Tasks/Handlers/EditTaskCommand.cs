using ToDoApp.Data;
using ToDoApp.Users.IdAcess;

namespace ToDoApp.Tasks.Handlers;

public class EditTaskCommand
{
    public string Title { get; set; }= string.Empty;
    public DateTime DeadLine { get; set; }
    public bool Done { get; set; }
    public string? Description { get; set; }
}